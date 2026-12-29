// Created 2026-12-29 by Claude Opus 5.6
// Runs on the audio thread and hands the raw microphone samples to the page in blocks.
const BLOCK = 2048;

class Capture extends AudioWorkletProcessor {
    block = new Float32Array(BLOCK);
    filled = 0;

    process(inputs) {
        const channel = inputs[0]?.[0];
        if (channel === undefined) {
            return true; // no microphone connected right now, the page notices the missing blocks
        }
        for (const sample of channel) {
            this.block[this.filled++] = sample;
            if (this.filled === BLOCK) {
                this.port.postMessage(this.block, [this.block.buffer]);
                this.block = new Float32Array(BLOCK);
                this.filled = 0;
            } // else: keep collecting
        }
        return true;
    }
}

registerProcessor('capture', Capture);
