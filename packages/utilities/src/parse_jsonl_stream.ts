import type { TransformCallback } from 'node:stream';
import { Transform } from 'node:stream';
import { StringDecoder } from 'node:string_decoder';

// TODO: Fix the issue with the separate 'data' and 'object' event - see below.
// For example, we could just have 'data' and it would just pass the object.
// For that, you can use the 'objectMode' param

/**
 * A transforming stream which accepts string/Buffer data with JSON Lines objects on input
 * and emits 'object' event for every parsed JavaScript objects.
 * The stream passes through the original data.
 * Each JSON object is expected to be on a separate line, some lines might be empty or contain whitespace.
 * After each JSON object there needs to be '\n' or end of stream.
 * This stream is especially useful for processing stream from Docker engine, such as:
 *
 * <pre>
 *  {"status":"Preparing","progressDetail":{},"id":"e0380bb6c0bb"}
 *  {"status":"Preparing","progressDetail":{},"id":"9f8566ee5135"}
 *  {"errorDetail":{"message":"no basic auth credentials"},"error":"no basic auth credentials"}
 * </pre>
 *
 * **WARNING**: You still need to consume the `data` event from the transformed stream,
 * otherwise the internal buffers will get full and the stream might be corked.
 */
export class ParseJsonlStream extends Transform {
    private pendingChunk: string | null = null;

    // Keeps the bytes of a multi-byte character that is split between two chunks.
    private readonly decoder = new StringDecoder('utf8');

    parseLineAndEmitObject(line: string): void {
        line = line.trim();

        if (!line) {
            return;
        }

        try {
            const obj = JSON.parse(line);
            this.emit('object', obj);
        } catch (e) {
            throw new Error(`Cannot parse JSON stream data ('${String(line)}'): ${String(e)}`);
        }
    }

    _transform(chunk: any, encoding: BufferEncoding, callback: TransformCallback): void {
        const allData = (this.pendingChunk ?? '') + this.decoder.write(chunk);
        this.pendingChunk = null;

        const lines = allData.split('\n');

        // One line can span multiple chunks, so if the new chunk doesn't end with '\n',
        // store the last part and later concat it with the new chunk
        if (lines[lines.length - 1] !== '') {
            this.pendingChunk = lines.pop()!;
        }

        try {
            for (let i = 0; i < lines.length; i++) {
                this.parseLineAndEmitObject(lines[i]);
            }
        } catch (err) {
            callback(err as Error, null);
            return;
        }

        callback(null, chunk);
    }

    // This function is called right after stream.end() is called by the writer.
    // It just tries to process the pending chunk and returns an error if that fails.
    _flush(callback: TransformCallback): void {
        const remainingData = (this.pendingChunk ?? '') + this.decoder.end();
        if (remainingData) {
            try {
                this.parseLineAndEmitObject(remainingData);
                this.pendingChunk = null;
            } catch (err) {
                callback(err as Error, null);
                return;
            }
        }
        callback();
    }
}
