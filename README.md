    # Movie Store API (Local MongoDB)

    This project is pre-configured to use a local MongoDB instance.

    ## Requirements
    - Node.js (>=14)
    - npm
    - MongoDB Community Server running locally (default port 27017)

    ## Setup & Run
    1. Start MongoDB locally. On many systems:

```
# If installed as a service
sudo systemctl start mongod

# Or via mongod directly
mongod --dbpath /path/to/your/db
```

2. Install dependencies:
```
npm install
```

3. (Optional) Seed the database with example data:
```
npm run seed
```

4. Start dev server:
```
npm run dev
```

API base: `http://localhost:5000`

## Postman
Import the provided `postman_collection.json` into Postman. Set `{{base_url}}` environment variable to `http://localhost:5000`.
