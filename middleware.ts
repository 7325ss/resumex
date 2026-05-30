import { withAuth } from "next-auth/middleware"

export default withAuth({
  pages: {
    signIn: "/login",
  },
})

export const config = {
  matcher: ["/process/:path*" ,"/upload/:path*", "/extract/:path*", "/dashboard/:path*"],
}
