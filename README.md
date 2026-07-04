# AdonisJS `urlFor` bug reproduction

This repository demonstrates a bug in AdonisJS where the `urlFor` helper function produces type error when using the type-safe API Client.

Keys information:

1. I created `apps/server/app/controllers/posts_controller.ts` with a `show` method that takes an `id` parameter.
2. I created a route in `apps/server/start/routes.ts` that maps to the `show` method of the `PostsController`.
3. I created `apps/server/app/controllers/hello_controller.ts` with an `index` method where I use the `urlFor` helper.

Steps where the bug can be reproduced:

```bash
cd packages/rpc
pnpm typecheck
```

Here is the error I get:

![terminal output](image.png)

Observation:

- I do have type safety in my IDE, but the error only appears when I run the type check

What I tried:

Adding this line `/// <reference path="../server/routes.d.ts" />` (which contains module augmentation for the type `RoutesList`) into `.adonisjs/client/data.d.ts` make it works.
