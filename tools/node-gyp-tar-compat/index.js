'use strict';

const tar = require('tar8');
const { PassThrough, Writable } = require('node:stream');

// node-gyp 12 uses tar.extract(options) as a Node Writable in stream.pipeline.
// tar 8 instead consumes an input stream and returns a Promise. Adapt that
// one legacy call shape while keeping extraction and validation in tar 8.
function extract(options = {}, files) {
    if (options.file || options.input) return tar.extract(options, files);

    const input = new PassThrough();
    let sink;
    const extraction = tar.extract({ ...options, input }, files);
    extraction.catch(error => {
        if (sink && !sink.destroyed) sink.destroy(error);
    });

    sink = new Writable({
        write(chunk, encoding, callback) {
            if (input.write(chunk, encoding)) callback();
            else input.once('drain', callback);
        },
        final(callback) {
            input.end();
            extraction.then(() => callback(), callback);
        },
        destroy(error, callback) {
            if (!input.destroyed) input.destroy(error || undefined);
            callback(error);
        }
    });
    return sink;
}

module.exports = { ...tar, extract, x: extract };
