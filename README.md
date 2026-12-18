# # Professional Website for a Car Dealership — Jutt Cars LTD
<img width="556" height="358" alt="website" src="https://github.com/user-attachments/assets/0bc8df1a-cb86-4c12-8f14-cfcb3d927e79" />


#### The business needs a brochure-style website that:
Jutt Cars LTD is a car importation and sales business in Tallaght, Dublin 24. It imports quality used passenger vehicles from Japan for resale in Ireland, focusing on German and Japanese makes such as Volkswagen, Audi, BMW, Toyota, Nissan and Honda.
Vehicles are bought from Japanese auctions, exporters and suppliers, then shipped to Ireland by Roll-on/Roll-off (RoRo) shipping. Each car is cleared through customs, registered, and inspected before sale. Customers can also request or pre-order specific vehicles.
Buyers need to know what is available, how the import process works, and that each car has been serviced, inspected and warrantied before they buy.
The brochure website will introduce the business and its history, present its vehicles and services, make it easy to get in touch, give clear opening hours and location, and build trust through honest information. It is a four-page site (Home, About, Services and Contact) built with HTML5, CSS and JavaScript. The internal database is a separate proposal and is not part of the website.


## Logbook
Site structure: Home (vehicles and enquiry), About, Services and Contact.
1. Home page. 
Built a hero, trust points, a four-step "How importing works" section, a car listing grid, a closing call to action, and the shared footer. The three example cars and trust statements are placeholders, and prices show "Price on enquiry" rather than invented figures. 

Problems: the header sat outside <body>, the logo link was empty, a link was nested in a button, and the charset, viewport and language attributes were missing. Resolution: cor-rected the document structure.

2.	Shared stylesheets. 
Problem: global rules for p, h1 and ul affected every page, and a test colour made text on the contact page unreadable. 
Resolution: split the styles into base.css, layout.css, components.css, and per-page files, with shared files loaded first.

3.	Relative file paths. 
Problem: pages in html/pages/ could not find the CSS and JavaScript files. 
Resolution: used ../../ paths and checked each request in the browser's Network tab.

4.	About page.  
Built an introduction, three service cards, a full-width promise band, the Tallaght location with the address in an <address> element, and a closing call to action, using the shared header and footer.

5.	Functional Contact page created
	Contact us Form with two cards
•	Left card: "Other ways to reach us" with email, phone and address, each with a copy button (email and phone), plus live open/closed status.
 
•	Right card: "Send a message" form
	1 required choice from Sales, Support, Partnership, Something else.
	Name: required.
	Email: required, checked for a valid format.
	Message: required, minimum 10 characters, maximum 1000, with a live character counter.
	Hidden honeypot field (_honey) to catch bots.
 
	Submit button created
•	The contact form sent to FormSubmit, which later showed a Cloudflare 521 outage. Resolved by moving to Web3Forms, then back to FormSubmit once the form was activated.
•	Button shows "Sending…" and is disabled during the request.
•	Success: green confirmation message, form reset, toast "Message sent".
•	Failure: red error message; the form keeps the visitor's entries.
•	Messages are emailed to juttcarsltd@gmail.com; nothing is stored onsite.
  
•	Contact page layout: The form card ran into the footer because the contact page's <body> class was missing and the CSS loaded in the wrong order. Re-solved by adding class="page-contact", loading base.css, layout.css, and com-ponents.css before the page file, and adding space above the footer.
•	Form submission: The HTML still contained the FormSubmit action and the _next redirect, which the script didn't use and which sent visitors to a thank-you page. Resolved by removing them, so the JavaScript sends the form.
•	Missing toast: The success pop-up had no element to show it in. Resolved by adding the toast element and guarding the script against a missing element.
•	Header: The site title was an "h1", which competed with the page heading. Resolved by using a styled paragraph, so each page has one "h1".
•	Colour scheme: Restored the original colours across all pages, with the naviga-tion bar and footer matching.

6.	Services page created
	Services page: Built the page with an intro, then services grouped into four sec-tions: buying a car (Retail, Wholesale, Auctions, Online Sales), quality and cover (inspection and service, warranty, insurance), selling and more (Trade-in, Parts, Renting Parking Spaces), and a closing call to action, and the menu and footer links same on every page.
	Services styles: Created css/pages/services.css with a card grid that shows one column on phones, two on tablets, and four on wide screens. The cards use the shared colours and components.


•	Broken relative file paths after moving files into css/ and js/ folders. Resolved by working out the ../../ paths.
•	Shared stylesheets: Global rules (p, h1, ul) were affecting every page. Resolved by splitting the CSS into base, layout, components, and per-page files.
•	Header and colour scheme: The header was rebuilt to match the original design, with the logo and title centred above a full-width navigation bar, and the original colours restored across all pages.
•	About and FAQ pages: Created page templates that share the same header, navigation, footer, and stylesheets.
•	The site was tested in Chrome [version], Firefox [version], Edge [version] and Safari [version]. Each page was checked for layout, colours, navigation, form validation and submission, and keyboard access. Testing at phone width used the browser's device mode. [Issue] was found in [browser], caused by [cause], and fixed by [fix]. Lighthouse returned an accessibility score of [score], and the HTML validator reported [number] errors.
Brows-er	Pages tested	Result
Chrome	Home, About, Services, Contact	Pass
Firefox	Home, About, Services, Contact	Pass
Edge	Home, About, Services, Contact	Pass
Brave	Home, About, Services, Contact	Pass
