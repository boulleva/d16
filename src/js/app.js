import RequestAccessPage from "../pages/request-access.html?raw";
import PushNotificationPage from "../pages/push-notification.html?raw";

const app = new Framework7({
  el: "#app",
  name: "F7 Request Access",
  theme: "auto",
  routes: [
    {
      path: "/",
      content:
        '<f7-page><f7-navbar title="Beranda" /><f7-list strong inset dividers><f7-list-item link="/request-access/" title="Request Access" /><f7-list-item link="/push-notification/" title="Push Notification" /></f7-list></f7-page>',
    },
    { path: "/request-access/", content: RequestAccessPage },
    { path: "/push-notification/", content: PushNotificationPage },
  ],
});
