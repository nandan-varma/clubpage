import { getAuth0 } from "./lib/auth0";

export async function proxy(request: Request) {
  return await getAuth0().middleware(request);
}

export const config = {
  // The v4 SDK mounts its auth endpoints under /auth/*; /profile is protected
  // server-side via getServerSideProps (auth0.withPageAuthRequired()).
  matcher: ["/auth/:path*"],
};
