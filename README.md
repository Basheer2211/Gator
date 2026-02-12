# Gator - RSS Feed Aggregator CLI

Gator is a command-line RSS feed aggregator built with TypeScript, PostgreSQL, and Drizzle ORM. It allows users to register, follow RSS feeds, and collect posts from them in a continuous loop.

## 📦 Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [PostgreSQL](https://www.postgresql.org/) (v14 or higher)
- npm or yarn

## 🚀 Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/gator.git
   cd gator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/gator_db
   ```

4. Run database migrations:
   ```bash
   npm run start reset
   ```

## ⚙️ Configuration

Gator uses a JSON configuration file located at `~/.gatorconfig.json`. It stores the currently logged-in user.

Example config:
```json
{
  "current_user_name": "kahya"
}
```

The config file is automatically managed when you use `login` and `register` commands.

## 📚 Available Commands

| Command | Description | Example |
|---------|-------------|---------|
| `register <name>` | Create a new user | `register kahya` |
| `login <name>` | Switch to an existing user | `login kahya` |
| `users` | List all registered users | `users` |
| `addfeed <name> <url>` | Add a new RSS feed | `addfeed "Hacker News" https://hnrss.org/newest` |
| `feeds` | List all feeds in the system | `feeds` |
| `follow <url>` | Follow a feed as the current user | `follow https://hnrss.org/newest` |
| `following` | List feeds followed by current user | `following` |
| `unfollow <url>` | Unfollow a feed | `unfollow https://hnrss.org/newest` |
| `agg <duration>` | Start aggregating feeds every `<duration>` | `agg 30s`, `agg 1m`, `agg 5m` |

## 🧪 Usage Examples

```bash
# Register and login
npm run start register alice
npm run start login alice

# Add a feed and follow it
npm run start addfeed "TechCrunch" https://techcrunch.com/feed/
npm run start follow https://techcrunch.com/feed/

# Start the aggregator (run in a separate terminal)
npm run start agg 1m

# See what you're following
npm run start following
```

## 📡 Feed Aggregation

The `agg` command starts a long-running process that:
- Fetches the oldest unfetched feed from the database
- Downloads and parses the RSS feed
- Prints the latest post titles to the console
- Updates the `last_fetched_at` timestamp
- Repeats every specified duration

Press `Ctrl+C` to gracefully shut down the aggregator.

## 🛠️ Development

```bash
# Run in development mode with hot reload
npm run dev -- <command>

# Build for production
npm run build

# Run production build
npm start -- <command>
```

## 📁 Project Structure

```
src/
├── db/           # Database connection and queries
├── commands/     # Command handlers
├── services/     # Business logic (feed aggregation)
├── utils/        # Helper functions
└── index.ts      # CLI entry point
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT
