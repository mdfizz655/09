import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login",
  },
});

export const config = {
  matcher: ["/add-car", "/my-added-cars", "/my-bookings", "/update-car/:path*"],
};
