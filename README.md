# CatDex

CatDex is a collectible game inspired by Pokémon GO.
Instead of Pokémon, users collect real cats.

## Features
- **Frontend**: Next.js 15, React 19, TypeScript, TailwindCSS, PWA.
- **Backend**: FastAPI, Python 3.12, SQLAlchemy, Alembic, PostgreSQL.
- **AI**: LocateAnything-3B (running locally) for cat detection, and Mistral API for generating collectible cards.

## Workflow
1. User opens the website.
2. User takes a picture.
3. LocateAnything-3B detects cats.
4. The cat is cropped.
5. The cropped image is sent to the Mistral API.
6. Mistral generates a collectible card.
7. The card is saved.
8. The collection is displayed inside CatDex.

## Installation

### Linux
Run the install script:
```bash
cd installer
./install.sh
```

### Windows
Run the install script:
```cmd
cd installer
install.bat
```

## Configuration
Make sure you have a `.env` file in the root of your project based on the `.env.example` file.

You need to provide your Mistral API key and configure database connections.

## Running

You can use Docker to run the entire stack:
```bash
docker-compose up -d
```

Ports:
- Frontend: `3001`
- Backend: `8000`
- LocateAnything: `8080` (locally)
- Database: `5432`

## Development
To run parts individually, check out the `frontend` and `backend` README files (if applicable), or run standard commands like `npm run dev` in `frontend` and `uvicorn main:app --reload` in `backend`.

## Docker
Using Docker is recommended. See the `docker-compose.yml` for configuration.

## Contributing
Feel free to open a PR!

## License
MIT License.
