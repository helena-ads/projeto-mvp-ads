import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync('index.html', 'utf8');
const readme = fs.readFileSync('README.md', 'utf8');

test('estrutura basica e acessibilidade do index.html', () => {
  assert.ok(html.includes('<!DOCTYPE html>'));
  assert.ok(html.includes('<html lang="pt-BR">'));
  assert.ok(html.includes('<meta name="description"'));
  assert.ok(html.includes('<footer'));
});

test('documentacao minima presente no README.md', () => {
  assert.ok(readme.includes('Projeto MVP'));
  assert.ok(readme.includes('Como executar'));
});
