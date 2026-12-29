import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

function mockApiPlugin(enabled) {
  return {
    name: "local-mock-api",
    apply: "serve",
    configureServer(server) {
      if (!enabled) return;

      server.middlewares.use((request, response, next) => {
        if (request.method !== "GET") {
          next();
          return;
        }

        void (async () => {
          try {
            const pathname = new URL(request.url ?? "/", "http://localhost").pathname;
            const { getMockResponse } = await server.ssrLoadModule("/src/mocks/server.ts");
            const data = getMockResponse(pathname);

            if (data === undefined) {
              next();
              return;
            }

            response.statusCode = 200;
            response.setHeader("Content-Type", "application/json; charset=utf-8");
            response.setHeader("Cache-Control", "no-store");
            response.end(JSON.stringify({ data }));
          } catch (error) {
            next(error);
          }
        })();
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      react(),
      mockApiPlugin(env.VITE_USE_MOCK_API !== "false"),
    ],
  };
});
