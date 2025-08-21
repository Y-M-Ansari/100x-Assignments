import {atom, selector} from "recoil";

export const MyNetworkAtom = atom({
   key : "MyNetwork",
   default : 102
})
export const JobsAtom = atom({
   key : "Jobs",
   default : 0
})
export const MessagingAtom = atom({
   key : "Messaging",
   default : 0
})
export const NotificationsAtom = atom({
   key : "Notifications",
   default : 12
})

export const totalNotificationSelector = selector({
   key : "totalNotificationSelector",
   get : ({get}) => {
      console.log(get);
      console.log(get(MyNetworkAtom));
      const networkCount = get (MyNetworkAtom);
      const jobsCount = get(JobsAtom);
      const notificationCount = get(NotificationsAtom);
      const messageCount = get(MessagingAtom);
      return networkCount + jobsCount + notificationCount + messageCount ;
   }
})