import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

function mockApiPlugin(enabled) {
  return {
    name: "local-mock-api",
    apply: "serve",
    configureServer(server) {
      if (!enabled) return;

      server.middlewares.use((request, response, next) => {
        void (async () => {
          try {
            const pathname = new URL(request.url ?? "/", "http://localhost").pathname;
            const { getMockResponse, createMockNewsletterSubscription } =
              await server.ssrLoadModule("/src/mocks/server.ts");

            if (
              request.method === "POST" &&
              pathname === "/api/v1/site/footer/newsletter-subscriptions"
            ) {
              let body = "";
              request.setEncoding("utf8");
              for await (const chunk of request) body += chunk;
              const payload = JSON.parse(body || "{}");
              const email = typeof payload.email === "string" ? payload.email.trim() : "";
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                response.statusCode = 400;
                response.setHeader("Content-Type", "application/json; charset=utf-8");
                response.end(JSON.stringify({ data: { success: false, message: "آدرس ایمیل معتبر نیست." } }));
                return;
              }
              response.statusCode = 200;
              response.setHeader("Content-Type", "application/json; charset=utf-8");
              response.setHeader("Cache-Control", "no-store");
              response.end(JSON.stringify({ data: createMockNewsletterSubscription(email) }));
              return;
            }

            if (request.method !== "GET") {
              next();
              return;
            }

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
