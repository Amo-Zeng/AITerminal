'use strict';

const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const { mkdtemp, mkdir, readFile, rm, writeFile } = require('node:fs/promises');
const { createReadStream } = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { pipeline } = require('node:stream/promises');
const test = require('node:test');
const tar = require('tar');

const nodeGypRequire = createRequire(require.resolve('node-gyp/package.json'));
const nodeGypTar = nodeGypRequire('tar');

test('node-gyp tar adapter extracts both files and streamed archives', async t => {
    const root = await mkdtemp(path.join(os.tmpdir(), 'aiterminal-node-gyp-tar-'));
    t.after(() => rm(root, { recursive: true, force: true }));

    const source = path.join(root, 'source');
    const archive = path.join(root, 'headers.tar');
    const fileDestination = path.join(root, 'from-file');
    const streamDestination = path.join(root, 'from-stream');
    const expected = 'AITerminal tar compatibility check\n';
    await mkdir(path.join(source, 'node-headers', 'include', 'node'), { recursive: true });
    await writeFile(path.join(source, 'node-headers', 'include', 'node', 'node.h'), expected);
    await tar.create({ cwd: source, file: archive }, ['node-headers']);
    await mkdir(fileDestination);
    await mkdir(streamDestination);

    await nodeGypTar.extract({ file: archive, cwd: fileDestination, strip: 1 });
    await pipeline(
        createReadStream(archive),
        nodeGypTar.extract({ cwd: streamDestination, strip: 1 })
    );

    const relativeHeader = path.join('include', 'node', 'node.h');
    assert.equal(await readFile(path.join(fileDestination, relativeHeader), 'utf8'), expected);
    assert.equal(await readFile(path.join(streamDestination, relativeHeader), 'utf8'), expected);
});
