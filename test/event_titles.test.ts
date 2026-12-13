import { describe, expect, it } from 'vitest';

import { lowercaseEventTitle, pluralizeEventTitle } from '@apify/utilities';

describe('pluralizeEventTitle()', () => {
    describe('single-word titles', () => {
        it('pluralizes regular words and preserves their casing', () => {
            expect(pluralizeEventTitle('result')).toBe('results');
            expect(pluralizeEventTitle('Place')).toBe('Places');
        });

        it('handles punctuation around the word', () => {
            expect(pluralizeEventTitle('(page)')).toBe('(pages)');
            expect(pluralizeEventTitle('page,')).toBe('pages,');
        });

        it('keeps acronyms and units unchanged', () => {
            expect(pluralizeEventTitle('MB')).toBe('MB');
            expect(pluralizeEventTitle('AI')).toBe('AI');
            expect(pluralizeEventTitle('10MB')).toBe('10MB');
        });

        it('appends "s" to acronyms that are known countable nouns', () => {
            expect(pluralizeEventTitle('URL')).toBe('URLs');
            expect(pluralizeEventTitle('URL', 1)).toBe('URL');
            // Already-plural form does not match the singular noun, so it stays unchanged
            expect(pluralizeEventTitle('URLS')).toBe('URLS');
        });
    });

    describe('multi-word titles', () => {
        it('pluralizes a leading noun followed by a verb', () => {
            expect(pluralizeEventTitle('Place scraped')).toBe('Places scraped');
        });

        it('pluralizes the last recognized noun', () => {
            expect(pluralizeEventTitle('Search result')).toBe('Search results');
            expect(pluralizeEventTitle('Scraped search result page')).toBe('Scraped search result pages');
        });

        it('leaves titles with no recognized noun unchanged', () => {
            expect(pluralizeEventTitle('data synced')).toBe('data synced');
        });

        it('pluralizes only the recognized noun, not other words', () => {
            expect(pluralizeEventTitle('follower and following')).toBe('followers and following');
        });

        it('does not pluralize acronyms or units within a title', () => {
            expect(pluralizeEventTitle('download 10MB')).toBe('downloads 10MB');
            expect(pluralizeEventTitle('Credit used by AI')).toBe('Credits used by AI');
        });

        it('pluralizes a known-noun acronym within a title', () => {
            expect(pluralizeEventTitle('Unique URL')).toBe('Unique URLs');
            expect(pluralizeEventTitle('Unique URL', 1)).toBe('Unique URL');
        });

        it('handles punctuation around words', () => {
            expect(pluralizeEventTitle('Add-on: Filter applied')).toBe('Add-on: Filters applied');
        });

        it('matches nouns stored in plural form without double-pluralizing', () => {
            expect(pluralizeEventTitle('Additional place details scraped')).toBe('Additional place details scraped');
        });

        it('keeps a trailing bracket as is and pluralizes the title before it', () => {
            expect(pluralizeEventTitle('Page processed (up to 10 jobs)')).toBe('Pages processed (up to 10 jobs)');
        });
    });

    describe('count parameter', () => {
        it('returns the singular title as-is for count of 1', () => {
            expect(pluralizeEventTitle('result', 1)).toBe('result');
            expect(pluralizeEventTitle('Place scraped', 1)).toBe('Place scraped');
        });

        it('singularizes a plural-stored title for count of 1', () => {
            expect(pluralizeEventTitle('results', 1)).toBe('result');
            expect(pluralizeEventTitle('Places scraped', 1)).toBe('Place scraped');
            expect(pluralizeEventTitle('Search results', 1)).toBe('Search result');
        });

        it('pluralizes for any count other than 1, including 0', () => {
            expect(pluralizeEventTitle('Place scraped', 0)).toBe('Places scraped');
        });
    });

    it('handles empty and whitespace-only input', () => {
        expect(pluralizeEventTitle('')).toBe('');
        expect(pluralizeEventTitle('   ')).toBe('');
    });
});

describe('lowercaseEventTitle()', () => {
    it.each([
        ['Result', 'result'],
        ['Search result', 'search result'],
        ['Page scraped', 'page scraped'],
        ['Results', 'results'],
        ['Report (PDF)', 'report (PDF)'],
    ])('lowercases a title that starts with a common noun: %j -> %j', (title, expected) => {
        expect(lowercaseEventTitle(title)).toBe(expected);
    });

    it.each([
        'Google search result',
        'Google Search result',
        'Actor start',
        'AI credit',
        'URL',
        'Q&A report',
        'result',
        'Scraped page',
        '',
    ])('keeps the casing of %j', (title) => {
        expect(lowercaseEventTitle(title)).toBe(title);
    });
});
