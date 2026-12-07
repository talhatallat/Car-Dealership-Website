# # Professional Website for a Car Dealership — Jutt Cars LTD

#### The business needs a brochure-style website that:
* Introduces Jutt Cars, its history and its commitment to customer service.
* Presents the vehicles and services on offer, so visitors understand what is available.
* Makes it easy to contact the dealership and ask questions or arrange a viewing.
* Gives clear, up-to-date information on location, opening hours and how to get in touch.
* Builds trust with new customers through clear, honest information.

The website will be a four-page site (Home, About, Vehicles, Contact, and FAQ as needed), built with HTML5, CSS and JavaScript. It will use a consistent layout, colour scheme and navigation, be optimised for mobile and desktop use, and meet accessibility standards so that all visitors, including those using screen readers or keyboards, can use it.

## Logbook
- Home page created
- About page created
- Functional Contact page created 
  - Contact us Form with two cards
    - Left card: "Other ways to reach us" with email, phone and address, each with a copy button (email and phone), plus open/closed status.
    - Right card: "Send a message" form
      - one required choice from Sales, Support, Partnership, Something else.
      - Name: required.
      - Email: required, checked for a valid format.
      - Message: required, minimum 10 characters, maximum 1000, with a live character counter.
      - Hidden honeypot field (_honey) to catch bots.
  - Submit button created
    - Sends via fetch to Web3Forms (https://api.web3forms.com/submit).
    - Requires the access key from web3forms.com, added in contact.js.
    - Button shows "Sending…" and is disabled during the request.
    - Success: green confirmation message, form reset, toast "Message sent".
    - Failure: red error message; the form keeps the visitor's entries.
    - Messages are emailed to juttcarsltd@gmail.com; nothing is stored on the site.
- FAQ page created
