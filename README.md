# Blockchain Simulator (Vite + React + TypeScript)

This is a very simple blockchain simulator built with React, TypeScript, and a Vite-style setup. It is meant for beginners to understand the basic idea of how blocks link together using hashes.

## What this simulator shows

- A list of blocks (the blockchain)
- Each block has:
  - Index (position in the chain)
  - Timestamp
  - Data (any text you type)
  - Previous hash (a short string based on the previous block)
  - Hash (a short string based on this block)
- A simple validity check that marks the chain as valid or invalid
- A "Tamper" button to change data in a block and see the chain become invalid

This is not a real cryptocurrency or secure blockchain. It is just for learning.

## How the simple hash works

We use a tiny custom "hash" function for learning. It is just a number computed from the text, not a secure cryptographic hash.

For each block, the hash is calculated from:

- Index
- Timestamp
- Data
- Previous hash