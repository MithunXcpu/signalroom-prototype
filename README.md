# SignalRoom - AI-Powered Call Intelligence

A working prototype demonstrating AI-powered investor call intelligence with real-time signal detection, timeline visualization, and export capabilities.

## Features

- **YouTube Video Integration**: Embedded call replay with full playback controls
- **Interactive Signal Timeline**: Clickable markers showing key moments, risk disclosures, commitments, and more
- **Side Panel Intelligence**: Detailed view of each signal with AI summary, transcript, confidence score, and speaker info
- **Signal Filtering**: Filter by signal type (key statements, forward-looking, risk disclosure, etc.)
- **Export Functionality**:
  - Export selected or all events as JSON
  - Generate executive memos automatically
  - Share links for collaboration
- **Injectable Data**: Replace `/public/data/signal-events.json` to instantly change the demo content
- **Dark Mode UI**: Professional enterprise-grade design

## Signal Types

| Type | Color | Description |
|------|-------|-------------|
| Key Statement | Blue | Important announcements and metrics |
| Forward-Looking | Purple | Guidance and future projections |
| Risk Disclosure | Orange | Risk factors and warnings |
| Commitment | Green | Promises and commitments made |
| Unanswered | Red | Questions that weren't fully addressed |
| Analyst Question | Indigo | Questions from analysts |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Import project at [vercel.com/new](https://vercel.com/new)
3. Deploy automatically

Or use the CLI:

```bash
npm i -g vercel
vercel
```

### Deploy to Netlify

1. Push to GitHub
2. Import project at [app.netlify.com](https://app.netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `.next`

## Customizing the Demo

### Change Signal Data

Edit `/public/data/signal-events.json` to update:

- Call metadata (title, company, date, participants)
- Signal events (timestamps, types, speakers, content)
- Risk and sentiment scores

The app will automatically load the new data without code changes.

### Data Structure

```json
{
  "callMetadata": {
    "id": "call-id",
    "title": "Call Title",
    "company": "Company Name",
    "date": "2026-01-25",
    "duration": "45:32",
    "participants": [...],
    "totalSignals": 18,
    "riskScore": 72,
    "sentimentScore": 78
  },
  "signalEvents": [
    {
      "id": "sig-001",
      "timestamp": 15,
      "timestampDisplay": "0:15",
      "type": "key_statement",
      "speaker": "John Mitchell",
      "speakerRole": "CEO",
      "title": "Event Title",
      "summary": "AI-generated summary",
      "transcript": "Exact quote from the call",
      "confidence": 96,
      "sentiment": "positive",
      "tags": ["revenue", "growth"]
    }
  ],
  "signalTypes": {...}
}
```

### Change the Video

Update the `videoId` prop in `/src/app/page.tsx`:

```tsx
<YouTube
  videoId="YOUR_YOUTUBE_VIDEO_ID"
  ...
/>
```

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Video**: react-youtube

## Project Structure

```
signalroom-prototype/
├── public/
│   └── data/
│       └── signal-events.json  # Injectable demo data
├── src/
│   └── app/
│       ├── globals.css         # Global styles
│       ├── layout.tsx          # Root layout
│       └── page.tsx            # Main SignalRoom page
└── package.json
```

## License

MIT
