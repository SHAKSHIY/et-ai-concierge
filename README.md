# ET AI Concierge

An AI-powered concierge for the Economic Times ecosystem. Built for ET Hackathon 2025.

## Setup

1. Clone the repo
2. Run `npm install`
3. Copy `.env.example` to `.env` and add your Anthropic/Groq API key
4. Run `npm run dev`

## What it does

- Profiles the user in a 4-step conversation
- Maps them to the right ET products (ET Prime, Markets, Masterclasses, Loans, Insurance)
- Switches to live Claude-powered Q&A after profiling
- Shows a personalized recommendation panel in real time

## Stack

React + Vite + Groq API
