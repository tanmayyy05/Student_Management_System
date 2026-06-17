#!/usr/bin/env bash
set -euo pipefail

echo "Installing backend dependencies"
cd "$(dirname "$0")/../backend"
npm install

echo "Installing frontend dependencies"
cd "../frontend"
npm install

echo "Setup complete"
