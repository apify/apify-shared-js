import pluralize from 'pluralize';

/**
 * Nouns commonly used in Actor event titles and unit names, in singular lowercase form.
 * Mined from the production `payPerEventNamingSuggestions` collection (most frequent countable
 * nouns, weighted by event count) and from the primary event titles of Apify Store Actors
 * (weighted by Actor count). Used to decide which word of a multi-word title to pluralize.
 */
const EVENT_TITLE_NOUNS = new Set([
    'account',
    'ad',
    'address',
    'alert',
    'analysis',
    'answer',
    'app',
    'article',
    'assessment',
    'audit',
    'award',
    'book',
    'brief',
    'business',
    'calculation',
    'call',
    'card',
    'case',
    'change',
    'channel',
    'check',
    'code',
    'comment',
    'company',
    'comparison',
    'contact',
    'contract',
    'creative',
    'creator',
    'credit',
    'cve',
    'dataset',
    'deal',
    'decision',
    'delta',
    'detail',
    'document',
    'domain',
    'dossier',
    'download',
    'email',
    'enrichment',
    'entity',
    'entry',
    'event',
    'extension',
    'extraction',
    'fee',
    'feed',
    'file',
    'filing',
    'filter',
    'flight',
    'follower',
    'frame',
    'game',
    'host',
    'hotel',
    'idea',
    'image',
    'insight',
    'invoice',
    'item',
    'itinerary',
    'job',
    'keyword',
    'lead',
    'license',
    'line',
    'link',
    'list',
    'listing',
    'location',
    'lookup',
    'lot',
    'market',
    'match',
    'mention',
    'message',
    'minute',
    'model',
    'name',
    'notice',
    'number',
    'observation',
    'offer',
    'operation',
    'opportunity',
    'order',
    'overview',
    'package',
    'page',
    'paper',
    'pdf',
    'permit',
    'person',
    'photo',
    'pin',
    'place',
    'plan',
    'plugin',
    'podcast',
    'point',
    'post',
    'posting',
    'price',
    'product',
    'profile',
    'project',
    'property',
    'provider',
    'query',
    'question',
    'rate',
    'recall',
    'record',
    'reel',
    'release',
    'repo',
    'report',
    'repository',
    'request',
    'restaurant',
    'result',
    'review',
    'row',
    'run',
    'scan',
    'scrape',
    'screenshot',
    'search',
    'second',
    'server',
    'short',
    'signal',
    'site',
    'snapshot',
    'start',
    'story',
    'suggestion',
    'summary',
    'task',
    'tender',
    'term',
    'token',
    'tool',
    'topic',
    'transaction',
    'transcript',
    'trend',
    'tweet',
    'unit',
    'url',
    'user',
    'username',
    'vehicle',
    'verification',
    'video',
    'vin',
    'website',
]);

/**
 * Words that are safe to pluralize: contain at least one lowercase letter (skips acronyms and
 * units like "MB", "AI") and no digits (skips things like "10MB").
 */
const isPluralizableWord = (word: string): boolean => /\p{Ll}/u.test(word) && !/\d/.test(word);

/**
 * All-caps acronyms are normally left unchanged, but one whose lowercase form is a known
 * countable noun ("URL") still gets a lowercase "s" appended ("URLs"). Only the exact singular
 * form qualifies - an already-plural "URLS" does not match, so it is never double-pluralized.
 */
const isKnownNounAcronym = (word: string): boolean =>
    /^\p{Lu}+$/u.test(word) && EVENT_TITLE_NOUNS.has(word.toLowerCase());

/**
 * Pluralizes a known-noun acronym by appending a lowercase "s" ("URL" -> "URLs"). A matching
 * acronym is always in singular form, so a count of 1 returns it unchanged.
 */
const pluralizeAcronym = (acronym: string, count?: number): string => (count === 1 ? acronym : `${acronym}s`);

/**
 * Strips punctuation like "(page)" or "Add-on:" so the word can be matched and transformed.
 * When the strip changes the word itself (e.g. possessives like "user's" -> "users"), the
 * caller's `replace` of the bare word no-ops and the original word stays unchanged.
 */
const stripToBareWord = (word: string): string => word.replace(/[^\p{L}\p{N}-]/gu, '');

/**
 * Lowercases the first letter of a developer-supplied event title so it reads naturally inside a
 * sentence ("$1.90 / 1,000 results"), but only when the first word is a common noun from
 * `EVENT_TITLE_NOUNS`. Everything else keeps the developer's casing, so proper nouns, brands and
 * acronyms stay as written: "Google search result", "Actor start", "AI credit", "Q&A report".
 * Only the first letter changes; the rest of the title is never touched.
 */
export const lowercaseEventTitle = (title: string): string => {
    const [firstWord = ''] = title.trim().split(/\s+/);
    const bareWord = stripToBareWord(firstWord);
    // Only "Result"-style words: an initial capital followed by lowercase letters
    if (!/^\p{Lu}\p{Ll}*$/u.test(bareWord)) return title;
    if (!EVENT_TITLE_NOUNS.has(pluralize.singular(bareWord.toLowerCase()))) return title;

    const index = title.indexOf(bareWord);
    return `${title.slice(0, index)}${bareWord.charAt(0).toLowerCase()}${title.slice(index + 1)}`;
};

/** Splits off a trailing bracket like " (up to 10 jobs)", which qualifies the unit rather than naming it. */
const TRAILING_BRACKET_REGEX = /^(.+?)(\s*\([^()]*\))$/;

/**
 * Pluralizes a developer-supplied event title or unit name for display (e.g. "$3.50 / 1,000 X").
 *
 * The `pluralize` library only understands single words - it blindly suffixes the last word of
 * a phrase, turning "Place scraped" into "Place scrapeds". This wrapper is conservative instead:
 * - a single word is pluralized directly ("result" -> "results"), unless it looks like an
 *   acronym or a unit ("MB", "10MB"), which is returned unchanged - except acronyms that are
 *   known countable nouns, which get an "s" appended ("URL" -> "URLs")
 * - in a multi-word title, only the last word recognized as a common countable noun is
 *   pluralized ("Place scraped" -> "Places scraped", "Search result" -> "Search results")
 * - a multi-word title with no recognized noun is returned unchanged, since an unmodified
 *   title beats a broken plural
 * - a trailing bracket is kept as is and the title before it is pluralized
 *   ("Page processed (up to 10 jobs)" -> "Pages processed (up to 10 jobs)")
 *
 * @param title The event title or unit name as entered by the Actor developer.
 * @param count Optional count. When it equals 1, the title is singularized instead, following
 *   the same conservative rules.
 */
export const pluralizeEventTitle = (title: string, count?: number): string => {
    const trimmed = title.trim();
    if (!trimmed) return trimmed;

    const [, titleBeforeBracket, bracket] = TRAILING_BRACKET_REGEX.exec(trimmed) ?? [];
    if (titleBeforeBracket && bracket) return `${pluralizeEventTitle(titleBeforeBracket, count)}${bracket}`;

    const transform = count === 1 ? pluralize.singular : pluralize;

    const words = trimmed.split(/\s+/);
    // We do use the library for any 1-word titles
    if (words.length === 1) {
        const bareWord = stripToBareWord(trimmed);
        if (isKnownNounAcronym(bareWord)) {
            return trimmed.replace(bareWord, pluralizeAcronym(bareWord, count));
        }
        if (!isPluralizableWord(bareWord)) return trimmed;
        return trimmed.replace(bareWord, transform(bareWord));
    }

    // We do look up the words in dictionary for any multi-word titles
    for (let i = words.length - 1; i >= 0; i--) {
        const bareWord = stripToBareWord(words[i]);
        if (isKnownNounAcronym(bareWord)) {
            words[i] = words[i].replace(bareWord, pluralizeAcronym(bareWord, count));
            return words.join(' ');
        }
        if (!isPluralizableWord(bareWord)) continue;
        if (!EVENT_TITLE_NOUNS.has(pluralize.singular(bareWord.toLowerCase()))) continue;

        words[i] = words[i].replace(bareWord, transform(bareWord));
        return words.join(' ');
    }

    return trimmed;
};
