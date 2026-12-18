// The whole file is wrapped in a function so its variables don't clash
// with anything else on the page.
(function () {

    // ---- 1. Find the elements on the page ----
    // getElementById looks up an element by its id attribute in contact.html.
    var form = document.getElementById('contact-form');
    var msg = document.getElementById('message');
    var count = document.getElementById('message-count');
    var nameIn = document.getElementById('name');
    var emailIn = document.getElementById('email-input');
    var status = document.getElementById('status');
    var btn = document.getElementById('submit-btn');
    var toast = document.getElementById('toast');

    // A simple pattern for checking that an email has text, @, a domain and a dot.
    // It doesn't prove the address exists; it only catches obvious typos.
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    // ---- 2. Show or clear an error under a field ----
    // errId is the id of the <div> that holds the error text.
    // If text is empty, the error is cleared.
    function setError(input, errId, text) {
        var el = document.getElementById(errId);
        el.textContent = text || '';
        // aria-invalid tells screen readers and the CSS that the field has a problem.
        if (input) input.setAttribute('aria-invalid', text ? 'true' : 'false');
        return !text; // true means "no error"
    }


    // ---- 3. Check every field when the form is submitted ----
    function validate() {
        var topic = form.querySelector('input[name="topic"]:checked');
        var ok = true; // becomes false if any field fails

        // Each line checks one field. "ok = ... && ok" keeps ok false once any check fails.
        ok = setError(null, 'topic-error', topic ? '' : 'Pick the topic that fits best.') && ok;
        ok = setError(nameIn, 'name-error', nameIn.value.trim() ? '' : 'Enter your name.') && ok;

        var e = emailIn.value.trim();
        var emailMsg = !e
            ? 'Enter your email address.'
            : (EMAIL_RE.test(e) ? '' : 'That email looks incomplete. Check for a typo, for example name@company.ie.');
        ok = setError(emailIn, 'email-error', emailMsg) && ok;

        var m = msg.value.trim();
        ok = setError(msg, 'message-error', m.length < 10 ? 'Write at least 10 characters so we can help.' : '') && ok;

        return ok;
    }


    // ---- 4. Show a small pop-up message at the bottom of the screen ----
    function showToast(text) {
        if (!toast) return; // do nothing if the toast <div> isn't in the HTML
        toast.textContent = text;
        toast.classList.add('show');  // CSS makes .show visible
        setTimeout(function () { toast.classList.remove('show'); }, 2400); // hide after 2.4 seconds
    }


    // ---- 5. Small live updates while the visitor types ----
    // Update the character counter.
    msg.addEventListener('input', function () {
        count.textContent = msg.value.length + ' / 1000';
        if (msg.value.trim().length >= 10) setError(msg, 'message-error', '');
    });

    // Clear the name and email errors as soon as they're fixed.
    nameIn.addEventListener('input', function () {
        if (nameIn.value.trim()) setError(nameIn, 'name-error', '');
    });

    emailIn.addEventListener('input', function () {
        if (EMAIL_RE.test(emailIn.value.trim())) setError(emailIn, 'email-error', '');
    });

    // Clear the topic error when a topic is picked.
    form.addEventListener('change', function (ev) {
        if (ev.target.name === 'topic') setError(null, 'topic-error', '');
    });


    form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        status.className = 'status';
        status.textContent = '';

        if (!validate()) {
            status.className = 'status err';
            status.textContent = 'Please fix the highlighted fields.';
            var firstInvalid = form.querySelector('[aria-invalid="true"]');
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        btn.disabled = true;
        btn.textContent = 'Sending…';

        var data = new FormData(form);
        data.append('_subject', 'New message from your website');
        data.append('_captcha', 'false');

        fetch('https://formsubmit.co/ajax/4d0674d8cbd145c0cf84cfa5dc4ca7b1', {
            method: 'POST',
            headers: { 'Accept': 'application/json' },
            body: data
        })
            .then(function (res) { return res.json(); })
            .then(function (json) {
                // FormSubmit may return success as true or as the text "true".
                if (!(json.success === true || json.success === 'true')) {
                    throw new Error(json.message || 'Send failed');
                }
                status.className = 'status ok';
                status.textContent = 'Thanks, your message is on its way. We will reply within one working day.';
                form.reset();
                count.textContent = '0 / 1000';
                showToast('Message sent');
            })
            .catch(function () {
                status.className = 'status err';
                status.textContent = 'Sorry, we could not send your message. Please try again or email us directly.';
            })
            .finally(function () {
                btn.disabled = false;
                btn.textContent = 'Send message';
            });
    });


    // ---- 7. Copy buttons for the email and phone number ----
    document.querySelectorAll('.copy').forEach(function (b) {
        var label = b.textContent; // remember the original text, e.g. "Copy address"
        b.addEventListener('click', function () {
            var text = b.getAttribute('data-copy'); // the value to copy, from the HTML
            // After 1.6 seconds, put the original label back.
            var reset = function () {
                setTimeout(function () { b.textContent = label; }, 1600);
            };
            // Some browsers block clipboard access. Fall back to a message.
            if (!navigator.clipboard) {
                b.textContent = 'Select and copy';
                reset();
                return;
            }
            navigator.clipboard.writeText(text).then(function () {
                b.textContent = 'Copied';
                reset();
            }, function () {
                b.textContent = 'Select and copy';
                reset();
            });
        });
    });


    // ---- 8. Show whether the office is open right now ----
    function updateHours() {
        // Get the current day and time in Irish time, regardless of where the visitor is.
        var parts = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Europe/Dublin',
            weekday: 'short',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        }).formatToParts(new Date());

        // Helper: find one part of the date, such as the weekday or hour.
        var get = function (type) {
            var p = parts.find(function (x) { return x.type === type; });
            return p ? p.value : '';
        };

        var isWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(get('weekday')) !== -1;
        // Convert the time to minutes since midnight: 09:00 = 540, 17:30 = 1050.
        var mins = parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10);
        var el = document.getElementById('open-status');

        if (isWeekday && mins >= 540 && mins < 1050) {
            el.textContent = 'We are open now';
            el.className = 'open-now';
        } else {
            el.textContent = 'We are closed now';
            el.className = 'closed-now';
        }
    }

    // If anything goes wrong here, clear the status rather than break the page.
    try {
        updateHours();
    } catch (e) {
        document.getElementById('open-status').textContent = '';
    }

})();