/**
 * @author Dami_Unicorn
 * Single Choice class
 */
var singleChoice = {
	event: new Event("onsinglechoice"),
	init: () => {
		
	},

	select: (element, callback) => {
		var _parent = element.parentNode;
		var baseClass;

		if (window[_parent.getAttribute("data-key")] === element.getAttribute("data-value")) return false;
		window[_parent.getAttribute("data-key")] = element.getAttribute("data-value");
		//console.log(`${_parent.getAttribute("data-key")} set to ${element.getAttribute("data-value")}`);

		//Loop through all options
		for (var child of _parent.children) {
			baseClass = child.getAttribute("data-base-class");
			child.className = baseClass ? baseClass : "choice";
		}

		baseClass = element.getAttribute("data-base-class");
		element.className = baseClass ? `${baseClass} selected` : "choice selected";

		if (callback) return callback({key: _parent.getAttribute("data-key"), value: element.getAttribute("data-value")});
	}
};