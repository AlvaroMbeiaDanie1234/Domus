/**
 * ;)
 * Follow us @myRoombus
 * I see the animations got you! We use the GSAP animation library.
 * As you can see, we made the entire site vanilla js.
 * No need for heavy frameworks for such a light application — just like our homes.
 * Yes. We love tabs! Yes. Eat that, space cadets!
 */

var start = () => {
	renderJumpButtons();
	//Newsletter.setupFooterNewsletter();
	NestColors.init();
	//Reserve.setDefaults();

	//Check for referal link
	var referrer = window.location.href.split("#")[1];
	if (referrer) localStorage.referrer = referrer;

	// var lastScrollY = 0, prevScrollY = 0;
	// var onScroll = () => {
	// 	prevScrollY = lastScrollY;
	// 	lastScrollY = window.scrollY;
	// 	startAnimation();
	// };

	// var isScrolling = false;
	// var startAnimation = () => {
	// 	if (!isScrolling) requestAnimationFrame(renderScrollAnimation);
	// 	isScrolling = true;
	// };

	// var renderScrollAnimation = () => {
	// 	isScrolling = false;

	// 	if (!isElementInViewport(build)) return ;
	// 	else {
	// 		BuildFrame.show();
	// 		window.removeEventListener("scroll", onScroll, false);
	// 	}
	// };

	// window.addEventListener("scroll", onScroll, false);
};

var isElementInViewport = (element) => {
	var bounding = element.getBoundingClientRect();
	return (bounding.top < window.innerHeight && bounding.bottom > 0);
};

var renderJumpButtons = () => {
	var jumpOver = (target) => {
		gsap.set(target.getElementsByClassName("icon"), {width: 28, height: 28, left: 18, top: 16});
		gsap.set(target.getElementsByClassName("icon-zoom"), {scale: 2, opacity: 0});
		gsap.set(target.getElementsByClassName("arrow_vector"), {fill: "#000000"});
		gsap.set(target.getElementsByClassName("label"), {color: "#FFFFFF"});

		return () => {
			gsap.to(target.getElementsByClassName("icon"), {width: "100%", height: "100%", left: 0, top: 0, duration: 0.25, ease: Cubic.easeOut});
			gsap.to(target.getElementsByClassName("icon-zoom"), {scale: 1, opacity: 1, duration: 0.5, ease: Cubic.easeOut});
			gsap.to(target.getElementsByClassName("arrow_vector"), {fill: "#FFFFFF", duration: 0.25, ease: Cubic.easeOut});
			gsap.to(target.getElementsByClassName("label"), {color: "#000000", duration: 0.25, ease: Cubic.easeOut});
		}
	};

	var jumpOut = (target) => {
		return () => {
			gsap.to(target.getElementsByClassName("icon"), {width: 28, height: 28, left: 18, top: 16, duration: 0.25, ease: Cubic.easeOut});
			gsap.to(target.getElementsByClassName("icon-zoom"), {scale: 2, opacity: 0, duration: 0.5, ease: Cubic.easeInOut});
			gsap.to(target.getElementsByClassName("arrow_vector"), {fill: "#000000", duration: 0.25, ease: Cubic.easeOut});
			gsap.to(target.getElementsByClassName("label"), {color: "#FFFFFF", duration: 0.25, ease: Cubic.easeOut});
		}
	};

	var elements = document.querySelectorAll(".jump-button");
	for (var element of elements) {
		element.addEventListener("mouseenter", jumpOver(element));
		element.addEventListener("mouseleave", jumpOut(element));
		element.addEventListener("touchstart", jumpOver(element));
		element.addEventListener("touchend", jumpOut(element));
	}
};

var gotoSlide = (target) => {
	gsap.to(window, { duration: 0.35, scrollTo: {y: `#${target}`, ease: Power2.easeInOut }});
};

var jumpTo = (target) => {
	var pos = document.getElementById(target).getBoundingClientRect();

	gsap.set(window, { scrollTo: {y : pos.y/1.5 }});
	gsap.to(window, { duration: 0.75, scrollTo: {y: pos.y, ease: Cubic.easeOut }});
}

var BuildFrame = {
	build: document.getElementById("build"),
	fromTitle: { opacity: 0, y: 25, scale: 1.25 },
	toTitle: { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: Power2.easeInOut },
	fromBody: { opacity: 0, y: 10 },
	toBody: { opacity: 1, y: 0, duration: 0.75, ease: Power2.easeInOut },
	fromButton: { opacity: 0, y: 10, scale: 1.05 },
	toButton: { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: Power2.easeInOut },
	isTransition: false,

	show: () => {
		var _this = BuildFrame;

		if (_this.isTransition) return;
		else _this.isTransition = true;

		var finishedTransition = () => { _this.isTransition = false; };
		var timeline = gsap.timeline({ paused: true, onComplete: finishedTransition });

		timeline.fromTo(document.getElementById("build-h1"), _this.fromTitle, _this.toTitle, 0.5)
			.fromTo(document.getElementById("build-h2"), _this.fromTitle, _this.toTitle, 0.75)
			.fromTo(document.getElementById("build-h3"), _this.fromTitle, _this.toTitle, 1)
			.fromTo(document.getElementById("build-features"), _this.fromTitle, _this.toTitle, 1.25)
			.fromTo(document.getElementById("build-summary"), _this.fromBody, _this.toBody, 1.25)
			.fromTo(document.getElementById("build-button"), _this.fromButton, _this.toButton, 1.5)
			.fromTo(_this.build,
				{backgroundSize: "150%"},
				{backgroundSize: "100%", duration: 2, ease: Power2.easeOut}, 0)
			.to(window, { duration: 1, scrollTo: {y: "#build-scroll-position", autoKill: false, ease: Power2.easeInOut }}, 0);

		timeline.play();
	}
}

/**
 * Changed style/scope for the heck of it
 */
var NestColors = {
	swatches: [],
	inProgress: false,
	scenes: [],
	currentIndex: 5,
	previousIndex: 1,

	textContentArea: document.getElementById("colors-text"),
	colorName: document.getElementById("color-name"),

	listOfNests: [
		["red", "#Love Red", "#FFFFFF"],
		["white", "#Love White", "#444444"],
		["pink", "#Love Pink", "#FFFFFF"],
		["teal", "Happy Teal", "#FFFFFF"],
		["yellow", "Bee Yellow", "#000000"],
		["grey", "#Love Black", "#FFFFFF"]
	],

	swapTo: (index) => {
		var _this = NestColors;

		if (_this.currentIndex == index || _this.inProgress) return ;
		else _this.inProgress = true;

		_this.previousIndex = NestColors.currentIndex;
		_this.currentIndex = index;

		var tl = gsap.timeline();

		tl.to(_this.swatches[_this.previousIndex], {duration: 0.5, ease: Cubic.easeInOut, height: "40px", top: 0, borderColor: "rgba(0,0,0,0.10)"}, 0)
		.to(_this.swatches[_this.currentIndex], {duration: 0.5, ease: Cubic.easeInOut, height: "60px", top: -10, borderColor: "rgba(255,255,255,0.10)"}, 0)
		.to(_this.textContentArea, {duration: 0.5, ease: Cubic.easeOut, color: _this.listOfNests[_this.currentIndex][2]})

		.fromTo(_this.colorName, {rotationX: 0, scale: 1}, {duration: 0.4, ease: Power2.easeIn, scale: 1.25, rotationX: 180}, 0.2)
		.set(_this.colorName, {innerText: `${_this.listOfNests[_this.currentIndex][1]}`}, 0.6)
		.to(_this.colorName, {duration: 0.4, ease: Power2.easeOut, scale: 1, rotationX: 360}, 0.6)

		.fromTo(_this.scenes[_this.previousIndex], {
			scale: 1,
			opacity: 1
		},
		{
			scale: 1.02,
			opacity: 0,
			duration: 0.5,
			ease: Cubic.easeInOut,
			onComplete: () => {
				gsap.set(_this.scenes[_this.previousIndex], {zIndex: 0, display: "none"});
			}
		}, 0)

		.set(_this.scenes[_this.currentIndex], {zIndex: 1, display: "block"}, 0.3)

		.fromTo(_this.scenes[_this.currentIndex], {
			scale: 1.02,
			opacity: 0
		},
		{
			scale: 1,
			opacity: 1,
			duration: 0.5,
			ease: Cubic.easeInOut,
			onComplete: () => {
				_this.inProgress = false;
			}
		}, 0.3);

		tl.play();
	},

	/**
	 * Initialize swatches to memory for speedy recall
	 */
	init: () => {
		var _this = NestColors;
		for (var i=0; i<_this.listOfNests.length; i++) {
			_this.swatches[i] = document.getElementById(`${_this.listOfNests[i][0]}-palette`);
			_this.scenes[i] = document.getElementById(`${_this.listOfNests[i][0]}-scene`);

			gsap.set(_this.scenes[i], {z: 0.1, display: "none"});
		}

		gsap.set(_this.colorName, {rotationX: 0});
		_this.swapTo(0);
	}
};


/**
 * Reservation class
 */
var Reserve = {
	tl: gsap.timeline({ paused: true }), tl2: gsap.timeline({ paused: true }), tl3: gsap.timeline({ paused: true }),
	client_id: undefined, client_secret: undefined, card: undefined,
	//stripe: Stripe('pk_test_6gSgl485GZhQWUVN2BD4FUKE00v6gd2qpg'),
	//api: "https://ee41a1b09941.ngrok.io/web/",
	stripe: Stripe('pk_live_LpVplpWmcEfQALVOJKN1lmdu00iFVXfIWS'),
	api: "https://api.roombus.com/web/",
	isBusy: false,
	reservationModel: "ANY", reservationType: "ANY",

	onSelectType: (e) => {
		var _this = Reserve;

		if (e.key === "reservationType") {
			if (e.value === "BUY") _this.tl.play();
			else if (e.value === "RENT") _this.tl.reverse();
			_this.reservationType = e.value;
		}
		else if (e.key === "reservationModel") _this.reservationModel = e.value;
	},

	setDefaults: () => {
		var _this = Reserve;

		gsap.set(document.getElementById("reserve-zero"), {opacity: 0, y: -5});
		gsap.set(document.getElementById("reserve-info"), {y: -5});

		var r1 = document.getElementById("reserve-slide-1");
		var r2 = document.getElementById("reserve-slide-2");
		var r3 = document.getElementById("reserve-slide-3");

		r2.style.display = r3.style.display = "none";
		r2.style.opacity = r3.style.opacity = 0;

		_this.tl.fromTo(document.getElementById("reserve-zero"), {opacity: 0, y: -10}, {opacity: 1, y: 0, duration: 0.4, ease: Cubic.easeInOut}, 0)
		.fromTo(document.getElementById("reserve-info"), {y: -60}, {y: 0, duration: 0.4, ease: Cubic.easeInOut}, 0);

		_this.tl2.fromTo(r1, {opacity: 1, y: 0, scale: 1}, {opacity: 0, y: -10, scale: 0.9, duration: 0.4, ease: Cubic.easeInOut, onComplete: _this.hide(r1)}, 0)
		.fromTo(r2, {opacity: 0, y: 10, scale: 0.9}, {opacity: 1, y: 0, scale: 1, duration: 0.4, ease: Cubic.easeInOut}, 0);

		_this.tl.reverse();
		_this.tl2.reverse();
		_this.setupPaymentButton();
	},

	hide: (element) => {
		return () => {
			element.style.display = "none";
		}
	},

	setupPaymentButton: () => {
		var _this = Reserve;
		var paymentRequest = _this.stripe.paymentRequest({
			country: 'US',
			currency: 'usd',
			total: {
				label: 'Roombus, Inc',
				amount: 10000,
			},
			requestPayerName: true,
			requestPayerEmail: true
		});

		paymentRequest.on('shippingaddresschange', function(ev) {
			if (ev.shippingAddress.country !== 'US') ev.updateWith({status: 'invalid_shipping_address'});
		});

		paymentRequest.on('paymentmethod', function (ev) {
			_this.getPaymentIntent(() => {
				_this.stripe.confirmCardPayment(
					_this.client_secret,
					{ payment_method: ev.paymentMethod.id },
					{ handleActions: false }
				).then(function(confirmResult) {
					if (confirmResult.error) ev.complete('fail');
					else {
						ev.complete('success');
						_this.showBusyView("payButton");

						setTimeout(() => {
							_this.showCompleteView(ev.payerName);
						}, 2000);

						// _this.stripe.confirmCardPayment(_this.client_secret).then(function(result) {
						// 	if (result.error) _this.hideBusyView();
						// 	else {
						// 		//Success
						// 		console.log(result);
						// 		_this.showCompleteView(ev.payerName);
						// 	}
						// });
					}
				});
			});
		 });

		var elements = _this.stripe.elements();
		var style = {
			paymentRequestButton: {
				theme: 'light',
				height: '54px'
			},
		};

		var prButton = elements.create('paymentRequestButton', { paymentRequest: paymentRequest, style: style });

		paymentRequest.canMakePayment().then(function(result) {
			if (result) prButton.mount('#payment-request-button');
			else document.getElementById('payment-request-button').style.display = 'none';
		});
	},

	getPaymentIntent: async (callback) => {
		var _this = Reserve;

		var response = await fetch(_this.api + "payment/intent", {
			method: "POST",
			headers: { 'Content-Type': 'application/json;charset=utf-8' },
			body: JSON.stringify({
				id: _this.client_id,
				model: _this.reservationModel,
				type: _this.reservationType,
				referrer: localStorage.referrer,
				light: document.getElementById("reserve-zero-check").checked ? "YES" : "NO"
			})
		});

		var data = await response.json();
		_this.client_id = data.id;
		_this.client_secret = data.secret;

		return typeof callback === "function" ? callback() : true;
	},

	CheckoutPayButton: () => {
		var _this = Reserve;

		_this.showBusyView("payButton");
	},

	switchToCardPayment: () => {
		var _this = Reserve;

		_this.getPaymentIntent();

		var style = {
			base: {
				fontFamily: "niveau-grotesk, sans-serif",
				fontSize: "18px",
				color: "#FFFFFF"
			}
		};

		var elements = _this.stripe.elements({ fonts: [{ cssSrc: 'https://use.typekit.net/eer7avs.css' }] });
		_this.card = elements.create("card", { style: style });
		_this.card.mount("#stripe-payment");

		document.getElementById("reserve-slide-2").style.display = "block";
		_this.tl2.play();
	},

	returnToSpecs: () => {
		var _this = Reserve;

		document.getElementById("reserve-slide-1").style.display = "block";
		_this.tl2.reverse();

		setTimeout(() => {
			document.getElementById("reserve-slide-2").style.display = "none";
		}, 500);
	},

	checkoutCardPayment: () => {
		var _this = Reserve;
		if (_this.isBusy) return ;

		var rName = document.getElementById("r-name").value;
		var rEmail = document.getElementById("r-email").value;
		var rPhone = document.getElementById("r-phone").value;
		var rState = document.getElementById("r-state").value;

		if (rName.length < 2) return document.getElementById("stripe-error").innerText = "Please enter your Full Name";
		else if (!_this.isValidEmail(rEmail)) return document.getElementById("stripe-error").innerText = "Please enter a valid email address";
		else if (rPhone.length < 10) return document.getElementById("stripe-error").innerText = "Please enter a valid phone number";
		else if (rState == "") return document.getElementById("stripe-error").innerText = "Please choose your state";

		document.getElementById("stripe-error").innerText = "";
		_this.isBusy = true;

		_this.stripe.confirmCardPayment(_this.client_secret, {
			payment_method: {
			  card: _this.card,
			  billing_details: {
				 name: rName,
				 email: rEmail,
				 phone: rPhone,
				 address: {
					 state: rState
				 }
			  }
			}
		 }).then(function(result) {
			 _this.isBusy = false;

			if (result.error) {
				document.getElementById("stripe-error").innerText = "⚠ " + result.error.message;

				var r2 = document.getElementById("reserve-slide-2");
				r2.style.display = "block";
				_this.tl3.reverse();

				setTimeout(() => { document.getElementById("reserve-slide-3").style.display = "none"; }, 1000);
			} else {
				if (result.paymentIntent.status === 'succeeded') _this.showCompleteView(rName);
			}
		});

		_this.showBusyView("cardPayment");
	},

	showBusyView: (origin) => {
		var _this = Reserve;
		var r1 = document.getElementById("reserve-slide-1");
		var r2 = document.getElementById("reserve-slide-2");
		var r3 = document.getElementById("reserve-slide-3");

		document.getElementById("busy-title").style.opacity = document.getElementById("busy-status-success").style.opacity = 
		document.getElementById("busy-status-summary").style.opacity = 0;
		document.getElementById("busy-status-sharers").style.opacity = 0;
		document.getElementById("busy-status-sharers").style.display = "none";

		r3.style.display = "block";
		document.getElementById("busy-blip").className = "busy";

		var originSlide = (origin == "payButton") ? r1 : r2;

		_this.tl3.fromTo(originSlide, {opacity: 1, y: 0, scale: 1}, {opacity: 0, y: -10, scale: 0.9, duration: 0.4, ease: Cubic.easeInOut, onComplete: _this.hide(r2)}, 0)
		.fromTo(r3, {opacity: 0, y: 10, scale: 0.5}, {opacity: 1, y: 0, scale: 1, duration: 0.4, ease: Cubic.easeInOut}, 0);
		
		_this.tl3.play();
	},

	showCompleteView: (name) => {
		var _this = Reserve;
		var tween = {opacity: 1, y: 0, ease: Cubic.easeInOut, duration: 1};

		document.getElementById("reserve-complete-name").innerText = name.split(" ")[0];
		document.getElementById("busy-status-sharers").style.display = "flex";
		document.getElementById("busy-blip").className = "";
		document.getElementById("reserve-slide-1").style.display = document.getElementById("reserve-slide-2").style.display = "none";

		_this.tl3.fromTo(document.getElementById("busy-title"), {y: 10}, tween, 0)
		.to(document.getElementById("busy-status-message"), { opacity: 0, y: -20, duration: 0.4, ease: Cubic.easeInOut }, 0)
		.to(document.getElementById("busy-icon"), { scale: 1.5, duration: 1, ease: Cubic.easeInOut }, 0.6)
		.to(document.getElementById("busy-blip"), { scale: 3, opacity: 0, duration: 1, ease: Cubic.easeInOut, onComplete: () => {
			gsap.set(document.getElementById("busy-blip"), { display: "none" });
		} }, 0.6)
		.fromTo(document.getElementById("busy-status-success"), {y: 40}, tween, 0.4)
		.fromTo(document.getElementById("busy-status-summary"), {y: 30}, tween, 0.5)
		.fromTo(document.getElementById("busy-status-sharers"), {y: 20, scale: 1.1}, {opacity: 1, y: 0, scale: 1, ease: Cubic.easeInOut, duration: 1}, 0.8);
	},

	showDepositInfo: () => {
		var notice = document.getElementById("reservation-notice");
		gsap.set(notice, { scale: 0.95, display: "block", opacity: 0 });
		gsap.to(notice, { duration: 0.35, scale: 1, opacity: 1 });
	},

	hideDepositInfo: () => {
		var notice = document.getElementById("reservation-notice");
		gsap.to(notice, { duration: 0.35, scale: 0.95, opacity: 0, onComplete: () => { notice.style.display = "none" } });
	},

	isValidEmail: (email) => {
		var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (typeof email !== 'string') {
			return false;
		}
		return EMAIL_REGEX.test(email);
	},

	shareToTwitter: function () {
		window.open("https://twitter.com/intent/tweet?text=I just reserved my Roombus Nest. Nest is a beautiful and smart tiny home with everything built in. Please Retweet! https://www.roombus.com/ %23life %23happiness&via=myRoombus", "_blank");
	},

	shareToFacebook: function () {
		window.open("https://www.facebook.com/sharer.php?u=https://www.roombus.com/", "_blank");
	}
};


/* var Newsletter = {
	setupFooterNewsletter: function () {
		var currentStatus = "IDLE";
		var send = document.getElementById("footerButtonSend");
		var busy = document.getElementById("footerButtonBusy");
		var done = document.getElementById("footerButtonDone");
		var button = document.getElementById("footerButton");
		var email = document.getElementById("newsletterEmail");

		gsap.set(send, {x: 0});

		button.addEventListener("mouseover", function () {
			if (currentStatus !== "IDLE") return;

			gsap.to(button, 0.5, { backgroundColor: Newsletter.isValidEmail(email.value) ? '#CC5CD2' : '#E57531', ease: Cubic.easeInOut });
		});
		button.addEventListener("mouseout", function () {
			if (currentStatus === "IDLE") gsap.to(button, { duration: 0.5, backgroundColor: '#321C3E', ease: Cubic.easeInOut });
		});
		button.addEventListener("click", async () => {
			if (!Newsletter.isValidEmail(email.value)) return ;

			currentStatus = "BUSY";
			gsap.to(button, { duration: 0.5, backgroundColor: 'orange', ease: Cubic.easeInOut });
			gsap.to(send, { duration: 1, x: -32, ease: Cubic.easeInOut });
			gsap.to(busy, { duration: 1, x: 0, ease: Cubic.easeInOut });

			var response = await fetch(Reserve.api + "newsletter/signup", {
				method: "POST",
				headers: { 'Content-Type': 'application/json;charset=utf-8' },
				body: JSON.stringify({
					email: email.value
				})
			});

			var data = await response.json();
			if (data.status !== 200) {
				currentStatus = "IDLE";
				gsap.to(button, { duration: 0.5, backgroundColor: 'red', ease: Cubic.easeInOut });
				gsap.to(send, { duration: 1, x: 0, ease: Cubic.easeInOut });
				gsap.to(busy, { duration: 1, x: 32, ease: Cubic.easeInOut });

				return ;
			}

			gsap.to(button, { duration: 0.5, backgroundColor: '#14B753', ease: Cubic.easeInOut });
			gsap.to(busy, { duration: 1, x: -32, ease: Cubic.easeInOut });
			gsap.to(done, { duration: 1, x: 0, ease: Cubic.easeInOut });

			setTimeout(() => {
				currentStatus = "IDLE";
				gsap.to(button, { duration: 0.5, backgroundColor: '#321C3E', ease: Cubic.easeInOut });
				gsap.to(send, { duration: 1, x: 0, ease: Cubic.easeInOut });
				gsap.to(done, { duration: 1, x: 32, ease: Cubic.easeInOut });

				//Reset placeholder text
				email.setAttribute("placeholder", "");

				//Clear email
				var exitInterval = setInterval(function () {
					if (email.value.length == 0) {
						clearInterval(exitInterval);

						//Re-Enter placeholder text
						var i = 0;
						var placeholderText = data.message;
						var placholderInterval = setInterval(function () {
							if (i >= placeholderText.length) {
								clearInterval(placholderInterval);
								return;
							}
							else i++;

							email.setAttribute("placeholder", placeholderText.substring(0, i));
						}, 30);

						return;
					}

					email.value = email.value.substring(0, email.value.length - 1);
				}, 30);
			}, 2500);
		});

		email.addEventListener("keyup", function () {
			document.getElementById("footerInputArea").className = Newsletter.isValidEmail(email.value) || !email.value.length ? "": "invalid";
		});
	 },

	//•••••• BASIC APP LOGIC ••••••/

	isValidEmail: function (email) {
		if (email == "") return false;
		var regex = /^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i;
		if (regex.test(email)) return true;
		else return false;
	}
} */

if (document.readyState !== 'loading') start();
else document.addEventListener('DOMContentLoaded', start);

/**
 * WhatsApp Integration
 */
var WhatsApp = {
	phoneNumber: "939901639",
	
	init: function() {
		var _this = this;
		
		// Ensure elements exist before attaching event listeners
		var whatsappButton = document.getElementById('whatsappButton');
		var closePopup = document.getElementById('closePopup');
		var sendWhatsapp = document.getElementById('sendWhatsapp');
		var whatsappInput = document.getElementById('whatsappInput');
		
		if (whatsappButton) {
			// Show popup when WhatsApp button is clicked
			whatsappButton.addEventListener('click', function() {
				var popup = document.getElementById('whatsappPopup');
				if (popup) popup.classList.add('active');
			});
		}
		
		if (closePopup) {
			// Close popup when close button is clicked
			closePopup.addEventListener('click', function() {
				var popup = document.getElementById('whatsappPopup');
				if (popup) popup.classList.remove('active');
			});
		}
		
		if (sendWhatsapp) {
			// Send message when send button is clicked
			sendWhatsapp.addEventListener('click', function() {
				_this.sendMessage();
			});
		}
		
		if (whatsappInput) {
			// Allow sending with Enter key (without Shift)
			whatsappInput.addEventListener('keydown', function(e) {
				if (e.key === 'Enter' && !e.shiftKey) {
					e.preventDefault();
					_this.sendMessage();
				}
			});
		}
	},
	
	sendMessage: function() {
		var _this = this;
		var inputElement = document.getElementById('whatsappInput');
		if (!inputElement) return;
		
		var message = inputElement.value.trim();
		
		if (message) {
			// Encode the message for URL
			var encodedMessage = encodeURIComponent(message);
			
			// Create the WhatsApp URL
			var whatsappUrl = "https://wa.me/" + _this.phoneNumber + "?text=" + encodedMessage;
			
			// Open WhatsApp in a new tab
			window.open(whatsappUrl, '_blank');
			
			// Clear the input field
			inputElement.value = '';
			
			// Close the popup
			var popup = document.getElementById('whatsappPopup');
			if (popup) popup.classList.remove('active');
		}
	}
};

// Initialize WhatsApp when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
	WhatsApp.init();
	ContactForm.init();
});

/**
 * Contact Form Integration
 */
var ContactForm = {
	init: function() {
		var form = document.getElementById('contactForm');
		if (form) {
			form.addEventListener('submit', function(e) {
				e.preventDefault();
				ContactForm.submitForm();
			});
		}
	},
	
	submitForm: function() {
		var name = document.getElementById('contactName').value.trim();
		var email = document.getElementById('contactEmail').value.trim();
		var phone = document.getElementById('contactPhone').value.trim();
		var message = document.getElementById('contactMessage').value.trim();
		
		// Simple validation
		if (!name || !email || !message) {
			alert('Please fill in all required fields.');
			return;
		}
		
		// Validate email format
		var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			alert('Please enter a valid email address.');
			return;
		}
		
		// Create message for WhatsApp
		var whatsappMessage = "New contact form submission:%0A%0A" +
		                      "Name: " + encodeURIComponent(name) + "%0A" +
		                      "Email: " + encodeURIComponent(email) + "%0A" +
		                      "Phone: " + encodeURIComponent(phone) + "%0A%0A" +
		                      "Message: " + encodeURIComponent(message);
		
		// Send to WhatsApp
		var whatsappUrl = "https://wa.me/939901639?text=" + whatsappMessage;
		window.open(whatsappUrl, '_blank');
		
		// Reset form
		document.getElementById('contactForm').reset();
		
		// Show success message
		alert('Thank you for your message! We will contact you soon via WhatsApp.');
	}

    
};


