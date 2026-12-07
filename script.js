(function () {
    var form = document.getElementById('contact-form');
    var msg = document.getElementById('message');
    var count = document.getElementById('message-count');
    var nameIn = document.getElementById('name');
    var emailIn = document.getElementById('email-input');
    var status = document.getElementById('status');
    var btn = document.getElementById('submit-btn');
    var toast = document.getElementById('toast');
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setError(input, errId, text) {
        var el = document.getElementById(errId);
        el.textContent = text || '';
        if (input) input.setAttribute('aria-invalid', text ? 'true' : 'false');
        return !text;
    }

    function validate() {
        var topic = form.querySelector('input[name="topic"]:checked');
        var ok = true;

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

    msg.addEventListener('input', function () {
        count.textContent = msg.value.length + ' / 1000';
        if (msg.value.trim().length >= 10) setError(msg, 'message-error', '');
    });

    nameIn.addEventListener('input', function () {
        if (nameIn.value.trim()) setError(nameIn, 'name-error', '');
    });

    emailIn.addEventListener('input', function () {
        if (EMAIL_RE.test(emailIn.value.trim())) setError(emailIn, 'email-error', '');
    });

    form.addEventListener('change', function (ev) {
        if (ev.target.name === 'topic') setError(null, 'topic-error', '');
    });

    form.addEventListener('submit', function (ev) {
        status.className = 'status';
        status.textContent = '';

        if (!validate()) {
            ev.preventDefault();
            status.className = 'status err';
            status.textContent = 'Please fix the highlighted fields.';
            var firstInvalid = form.querySelector('[aria-invalid="true"]');
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        // Valid: the browser submits the form normally to FormSubmit.
        btn.disabled = true;
        btn.textContent = 'Sending…';
    });

    function showToast(text) {
        toast.textContent = text;
        toast.classList.add('show');
        setTimeout(function () { toast.classList.remove('show'); }, 2400);
    }

    document.querySelectorAll('.copy').forEach(function (b) {
        var label = b.textContent;
        b.addEventListener('click', function () {
            var text = b.getAttribute('data-copy');
            var reset = function () {
                setTimeout(function () { b.textContent = label; }, 1600);
            };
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

    // Open or closed status in Irish time, Monday to Friday, 09:00 to 17:30.
    function updateHours() {
        var parts = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Europe/Dublin',
            weekday: 'short',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        }).formatToParts(new Date());

        var get = function (type) {
            var p = parts.find(function (x) { return x.type === type; });
            return p ? p.value : '';
        };

        var isWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(get('weekday')) !== -1;
        var mins = parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10);
        var el = document.getElementById('open-status');

        if (isWeekday && mins >= 540 && mins < 1050) {
            el.textContent = 'We are open now';
            el.className = 'open-now';
        } 
        else {
            el.textContent = 'We are closed now';
            el.className = 'closed-now';
        }
    }

    try {
        updateHours();
    } 
    catch (e) {
        document.getElementById('open-status').textContent = '';
    }
})();