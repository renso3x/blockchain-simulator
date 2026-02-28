import React, { useMemo, useState } from 'react';

export type Block = {
  index: number;
  timestamp: string;
  data: string;
  previousHash: string;
  hash: string;
};

function simpleHash(input: string): string {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = (hash * 31 + char) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
}

function calculateBlockHash(block: Omit<Block, 'hash'>): string {
  return simpleHash(
    `${block.index}|${block.timestamp}|${block.data}|${block.previousHash}`
  );
}

function createGenesisBlock(): Block {
  const base = {
    index: 0,
    timestamp: new Date().toLocaleString(),
    data: 'Genesis Block',
    previousHash: '0',
  };
  return { ...base, hash: calculateBlockHash(base) };
}

function createNextBlock(previousBlock: Block, data: string): Block {
  const base = {
    index: previousBlock.index + 1,
    timestamp: new Date().toLocaleString(),
    data,
    previousHash: previousBlock.hash,
  };
  return { ...base, hash: calculateBlockHash(base) };
}

function isChainValid(chain: Block[]): boolean {
  if (chain.length === 0) return false;

  for (let i = 1; i < chain.length; i++) {
    const current = chain[i];
    const previous = chain[i - 1];

    const expectedHash = calculateBlockHash({
      index: current.index,
      timestamp: current.timestamp,
      data: current.data,
      previousHash: current.previousHash,
    });

    if (current.previousHash !== previous.hash) return false;
    if (current.hash !== expectedHash) return false;
  }

  return true;
}

export const App: React.FC = () => {
  const [blockchain, setBlockchain] = useState<Block[]>([createGenesisBlock()]);
  const [newBlockData, setNewBlockData] = useState('');

  const isValid = useMemo(() => isChainValid(blockchain), [blockchain]);

  const handleAddBlock = () => {
    if (!newBlockData.trim()) return;

    const lastBlock = blockchain[blockchain.length - 1];
    const newBlock = createNextBlock(lastBlock, newBlockData.trim());
    setBlockchain((prev) => [...prev, newBlock]);
    setNewBlockData('');
  };

  const handleReset = () => {
    setBlockchain([createGenesisBlock()]);
    setNewBlockData('');
  };

  const handleTamper = (index: number) => {
    setBlockchain((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], data: copy[index].data + ' (tampered)' };
      return copy;
    });
  };

  return (
    <div className="app">
      <section className="controls">
        <h2>Add a new block</h2>
        <div className="controls-row">
          <input
            type="text"
            placeholder="Enter some data (e.g. 'Alice pays Bob 5 coins')"
            value={newBlockData}
            onChange={(e) => setNewBlockData(e.target.value)}
          />
          <button onClick={handleAddBlock}>Add Block</button>
          <button className="secondary" onClick={handleReset}>
            Reset Chain
          </button>
        </div>
        <p className="hint">
          Tip: Try adding a few blocks, then click "Tamper" on one block and
          see what happens to the chain validity.
        </p>
      </section>

      <section className="status">
        <h2>Chain Status</h2>
        <p>
          Chain is{' '}
          <span className={isValid ? 'valid' : 'invalid'}>
            {isValid ? 'VALID ✅' : 'INVALID ❌'}
          </span>
        </p>
      </section>

      <section className="chain">
        <h2>Blocks</h2>
        <div className="blocks">
          {blockchain.map((block, i) => (
            <div key={block.hash + i} className="block">
              <div className="block-header">
                <span className="badge">Block {block.index}</span>
                {i !== 0 && (
                  <button
                    className="tiny-button"
                    type="button"
                    onClick={() => handleTamper(i)}
                  >
                    Tamper
                  </button>
                )}
              </div>
              <div className="block-field">
                <strong>Timestamp:</strong>
                <span>{block.timestamp}</span>
              </div>
              <div className="block-field">
                <strong>Data:</strong>
                <span>{block.data}</span>
              </div>
              <div className="block-field">
                <strong>Previous Hash:</strong>
                <code>{block.previousHash}</code>
              </div>
              <div className="block-field">
                <strong>Hash:</strong>
                <code>{block.hash}</code>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
