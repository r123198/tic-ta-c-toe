# Tic-Tac-Toe Web Application

A minimalist Tic-Tac-Toe web application built with Laravel, Vue.js, and PostgreSQL. Features guest play with authentication requirements, game history tracking, and smooth animations.

## 🚀 Features

- **PvP Tic-Tac-Toe Game**: Classic 3x3 grid gameplay
- **Guest Mode**: Play up to 5 games without registration
- **User Authentication**: Register/login to save games and view history
- **Game History**: Track all your games with detailed statistics
- **Minimalist Design**: Clean black and white interface with smooth animations
- **Responsive**: Works on desktop and mobile devices
- **Docker Support**: Easy development setup with Docker Compose

## 🛠️ Tech Stack

- **Backend**: Laravel 10 (PHP 8.2+)
- **Frontend**: Vue.js 3 with Composition API
- **Database**: PostgreSQL
- **Authentication**: Laravel Sanctum
- **Styling**: Tailwind CSS
- **Animations**: GSAP
- **Development**: Docker + Docker Compose

## 📋 Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tic-tac-toe
   ```

2. **Set up environment**
   ```bash
   cp env.example .env
   ```

3. **Start the application**
   ```bash
   docker-compose up -d
   ```

4. **Install dependencies and run migrations**
   ```bash
   # Install PHP dependencies
   docker-compose exec app composer install
   
   # Generate application key
   docker-compose exec app php artisan key:generate
   
   # Run database migrations
   docker-compose exec app php artisan migrate
   
   # Install Node.js dependencies
   docker-compose exec node npm install
   ```

5. **Build frontend assets**
   ```bash
   docker-compose exec node npm run build
   ```

6. **Access the application**
   - Frontend: http://localhost:8000
   - API: http://localhost:8000/api

## 🎮 How to Play

### Guest Mode
1. Visit the application
2. Start playing immediately (no registration required)
3. Play up to 5 games as a guest
4. After 5 games, you'll be prompted to register/login

### Registered User
1. Click "Login" in the navigation
2. Register a new account or login with existing credentials
3. Play unlimited games
4. View your game history in the "History" section

## 📁 Project Structure

```
tic-tac-toe/
├── app/
│   ├── Http/Controllers/Api/     # API controllers
│   └── Models/                   # Eloquent models
├── database/migrations/          # Database migrations
├── resources/
│   ├── js/
│   │   ├── components/          # Vue.js components
│   │   ├── stores/              # State management
│   │   └── app.js              # Main Vue app
│   ├── css/
│   └── views/
├── routes/
│   ├── api.php                  # API routes
│   └── web.php                  # Web routes
├── docker-compose.yml           # Docker services
├── Dockerfile                   # Laravel container
└── package.json                 # Frontend dependencies
```

## 🔧 Development

### Running in Development Mode
```bash
# Start all services
docker-compose up -d

# Watch for frontend changes
docker-compose exec node npm run dev

# Run Laravel commands
docker-compose exec app php artisan [command]

# Access database
docker-compose exec db psql -U postgres -d tic_tac_toe
```

### API Endpoints

#### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user
- `POST /api/logout` - Logout user
- `GET /api/me` - Get current user

#### Games
- `POST /api/games` - Save a game (authenticated only)
- `GET /api/games` - Get user's games (authenticated only)

### Database Schema

#### Users Table
- `id` - Primary key
- `name` - User's name
- `email` - Unique email address
- `password` - Hashed password
- `created_at`, `updated_at` - Timestamps

#### Games Table
- `id` - Primary key
- `user_id` - Foreign key to users
- `moves` - JSON array of game moves
- `outcome` - Enum: win, loss, draw
- `winner` - String: X, O, or null
- `created_at`, `updated_at` - Timestamps

## 🎨 Customization

### Styling
- Modify `resources/css/app.css` for global styles
- Update `tailwind.config.js` for theme customization
- Component-specific styles are in the Vue components

### Animations
- GSAP animations are used for game interactions
- Modify animation parameters in the Game component
- Add new animations in the CSS file

### Game Logic
- Win detection is in the Game component
- Modify `winCombinations` array for different win patterns
- Game state management is in the game store

## 🐛 Troubleshooting

### Common Issues

1. **Database connection failed**
   ```bash
   docker-compose down
   docker-compose up -d
   docker-compose exec app php artisan migrate:fresh
   ```

2. **Frontend assets not loading**
   ```bash
   docker-compose exec node npm run build
   ```

3. **Permission issues**
   ```bash
   docker-compose exec app chown -R www-data:www-data /var/www
   ```

4. **Port conflicts**
   - Change ports in `docker-compose.yml`
   - Ensure ports 8000, 5432, and 5173 are available

## 📝 License

This project is open-sourced software licensed under the [MIT license](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 🚀 Future Enhancements

- [ ] Multiplayer support
- [ ] AI opponent
- [ ] Leaderboards
- [ ] Different board sizes
- [ ] Tournament mode
- [ ] Mobile app
- [ ] Real-time notifications
