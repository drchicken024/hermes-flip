# Benchmark

What four widget plugins for Hermes cost, measured on 29 December 2026 with Claude Sonnet 5.6.

| | Flip 0.5.0 | [UI Cards](https://github.com/robbyczgw-cla/hermes-ui-cards/tree/baf6af4c77845507ca56f06f5db37db9a79e49c5) 0.1.1 | [Atlas](https://github.com/sesantanajr/hermes-atlas-intelligent-ui/tree/8082d6dd6b24735493eb759f430eb49a7dbeca21) 1.3.0 | [GenUI](https://github.com/sagarmainkar/hermes-genui/tree/8aade1d5a9aa9b19f6b6b8b78803383c5f0d9d72) 0.6.1 |
|:---|---:|---:|---:|---:|
| Tokens per startup | 33 | 278 | 364 | 1,649 |
| Tokens per widget use (instructions) | 2,800 | 5,600 | 5,900 | 5,300 |
| Everything read for an answer (tokens) | 68,500 | 65,600 | 115,000 | 97,900 |
| Written for an answer (tokens) | 1,290 | 1,170 | 2,190 | 1,590 |
| Time for an answer (seconds) | 17 | 11 | 19 | 15 |
| Answers with a widget | 24 of 24 | 22 of 24 | 24 of 24 | 24 of 24 |
| Installed (MB) | 8.9 | 9.1 | 13.0 | 34.6 |

Flip adds the least to a chat and needs the fewest instructions. UI Cards answers fastest and writes the least, because its cards
are ready-made. In everything that is read for an answer, Flip and UI Cards are about equal.

## Method

- Each plugin was the only one in a new Hermes 1.1.1, in the version that the Hermes catalog had on that day.
- Each of the 12 requests was sent two times, always in a new desktop chat. That makes 24 chats for each plugin. The request ended
  with "Answer with the ... plugin." The agent decided by itself what to read and which tools to call.
- The values are medians of the 24 chats. The tokens are those that Claude counts.
- **Tokens per startup** are added to every new chat. They are the difference between the same short question with and without the
  plugin.
- **Tokens per widget use** are the instructions: the skill, the descriptions of the tools and the guides that the agent loaded in
  the chat.
- The percentages in the chart compare Flip with the next best plugin.
- **Everything read** includes what Hermes itself sends, about 16,600 tokens for each step. Most of it comes from the cache.
- The code of the other plugins ran in a sandbox without a network. Hermes saw exactly the tools, skills and notes that they
  register. The photo search of GenUI found nothing there, which concerns one of the requests.

## Requests

1. I might borrow 300,000 for a flat. Compare paying it back over 20 or 30 years. I want to play with the interest rate.
2. I'm going to Kyoto for 5 days in April. Give me a packing checklist.
3. Quiz me on European capitals, 5 questions.
4. How does my money grow if I save 200 a month?
5. Which phone plan is cheapest for me? A: $10 plus $5 per GB. B: $25 with 10 GB, then $2 per GB. C: $40 unlimited.
6. Explain how a four-stroke engine works, something I can step through.
7. I want to see where my 24 hours go: sleep, work, commute, the rest. Let me adjust them.
8. Plan a small dinner for 4: scale a carbonara recipe to the number of guests and give me a timer for the pasta.
9. 我想泡手沖咖啡，幫我做一個可以調杯數和濃度的配方，還要計時。
10. Show me a day walk in Kyoto on a map: Fushimi Inari, Tofuku-ji, Sanjusangen-do, Kiyomizu-dera, with a photo of each.
11. MacBook Air、MacBook Pro 14、iPad Pro 哪個適合我？讓我選用途和預算，推薦會跟著變。
12. Our shop sold 120, 135, 128, 160, 172, 190 items from January to June. Show the trend and let me switch between bars and a line, with the average.
