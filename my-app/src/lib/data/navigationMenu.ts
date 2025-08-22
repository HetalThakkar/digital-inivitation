import { Columns } from "lucide-react";

// src/lib/data/navigation.ts
export const navigationMenu = {
 wedding: {
   title: 'Wedding',
   columns: [
     {
       heading: 'Wedding invites',
       headingPath: '/invitations/wedding',
       links: [
         { name: 'All', path: '/invitations/wedding' },
         { name: 'Elegant', path: '/invitations/wedding/elegant' },
         { name: 'Rustic', path: '/invitations/wedding/rustic' },
         { name: 'Floral & Botanical', path: '/invitations/wedding/floral-botanical' },
         { name: 'Modern', path: '/invitations/wedding/modern' },
         { name: 'Simple', path: '/invitations/wedding/simple' },
         { name: 'Indian', path: '/invitations/wedding/indian' },
         { name: 'Vintage', path: '/invitations/wedding/vintage' },
         { name: 'Beach', path: '/invitations/wedding/beach' },
         { name: 'Photo', path: '/invitations/wedding/photo' },
         { name: 'Destination', path: '/invitations/wedding/destination' },
         { name: 'Premium', path: '/invitations/wedding/premium' }
       ]
     },
     {
       heading: 'Save the date',
       headingPath: '/save-the-date',
       links: [
         { name: 'Rustic', path: '/save-the-date/rustic' },
         { name: 'Simple', path: '/save-the-date/simple' },
         { name: 'Destination', path: '/save-the-date/destination' },
         { name: 'Photo', path: '/save-the-date/photo' }
       ]
     },
     {
       heading: 'Party',
       headingPath: '/invitations/wedding-party',
       links: [
         { name: 'Engagement party', path: '/invitations/engagement-party' },
         { name: 'Bridal shower', path: '/invitations/bridal-shower' },
         { name: 'Bachelor party', path: '/invitations/bachelor-party' },
         { name: 'Bachelorette party', path: '/invitations/bachelorette-party' },
         { name: 'Rehearsal dinner', path: '/invitations/rehearsal-dinner' }
       ]
     },
     {
       heading: 'Stationery',
       headingPath: '/wedding-stationery',
       links: [
         { name: 'RSVP cards', path: '/cards/rsvp' },
         { name: 'Bridesmaid cards', path: '/cards/bridesmaid' },
         { name: 'Engagement announcements', path: '/announcements/engagement' },
         { name: 'Wedding announcements', path: '/announcements/wedding' }
       ]
     },
     {
       heading: 'Greetings',
       headingPath: '/cards/wedding',
       links: [
         { name: 'Wedding', path: '/cards/wedding' },
         { name: 'Thank you', path: '/cards/thank-you' },
         { name: 'Engagement', path: '/cards/engagement' }
       ]
     }
   ],
   uploadSection: true
 },
 festival:{
    title:'Festival',
    columns:[
       {
       heading: 'Wedding invites',
       headingPath: '/invitations/wedding',
       links: [
         { name: 'All', path: '/invitations/wedding' },
         { name: 'Elegant', path: '/invitations/wedding/elegant' },
         { name: 'Rustic', path: '/invitations/wedding/rustic' },
         { name: 'Floral & Botanical', path: '/invitations/wedding/floral-botanical' },
         { name: 'Modern', path: '/invitations/wedding/modern' },
         { name: 'Simple', path: '/invitations/wedding/simple' },
         { name: 'Indian', path: '/invitations/wedding/indian' },
         { name: 'Vintage', path: '/invitations/wedding/vintage' },
         { name: 'Beach', path: '/invitations/wedding/beach' },
         { name: 'Photo', path: '/invitations/wedding/photo' },
         { name: 'Destination', path: '/invitations/wedding/destination' },
         { name: 'Premium', path: '/invitations/wedding/premium' }
       ]
     },
     {
       heading: 'Save the date',
       headingPath: '/save-the-date',
       links: [
         { name: 'Rustic', path: '/save-the-date/rustic' },
         { name: 'Simple', path: '/save-the-date/simple' },
         { name: 'Destination', path: '/save-the-date/destination' },
         { name: 'Photo', path: '/save-the-date/photo' }
       ]
     },
     {
       heading: 'Party',
       headingPath: '/invitations/wedding-party',
       links: [
         { name: 'Engagement party', path: '/invitations/engagement-party' },
         { name: 'Bridal shower', path: '/invitations/bridal-shower' },
         { name: 'Bachelor party', path: '/invitations/bachelor-party' },
         { name: 'Bachelorette party', path: '/invitations/bachelorette-party' },
         { name: 'Rehearsal dinner', path: '/invitations/rehearsal-dinner' }
       ]
     },
     {
       heading: 'Stationery',
       headingPath: '/wedding-stationery',
       links: [
         { name: 'RSVP cards', path: '/cards/rsvp' },
         { name: 'Bridesmaid cards', path: '/cards/bridesmaid' },
         { name: 'Engagement announcements', path: '/announcements/engagement' },
         { name: 'Wedding announcements', path: '/announcements/wedding' }
       ]
     },
     {
       heading: 'Greetings',
       headingPath: '/cards/wedding',
       links: [
         { name: 'Wedding', path: '/cards/wedding' },
         { name: 'Thank you', path: '/cards/thank-you' },
         { name: 'Engagement', path: '/cards/engagement' }
       ]
     }
   ],
   uploadSection: true
 }
};