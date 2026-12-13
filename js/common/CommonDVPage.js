let CommonDVPage = function (options) {
	if (!options.$id.length) throw new Error("$id required");
	if (!options.$dv.length) throw new Error("$dv required");
	if (!options.$btnAction) throw new Error("$btnAction required");
	if (!options.additionalTrackingFields) options.additionalTrackingFields = {};
	if (!options.dvGenerator) throw new Error("dvGenerator required");
	if (!options.utils) throw new Error("utils required");

	let bindEvents = function () {
		let fn = function () {
			let dv = options.dvGenerator.getDV(options.$id.val());
			if (!isNaN(dv)) {
				options.$dv.val(dv);
			}
		};
		options.$id.on("keyup", fn);
		options.$id.on("change", fn);
	};

	let checkCheckbox = function () {
		// We can support cases in which the check is not present in the page.
		if (options.$chkUseDv && options.$chkUseDv.length && !options.$chkUseDv.prop("checked")) {
			options.$chkUseDv.click();
		}
	};

	let displayCheckbox = function () {
		// If hidden, display DV checkbox and inputs:
		if (options.$chkUseDv && options.$chkUseDv.length && options.$chkUseDv.prop("disabled")) {
			options.$chkUseDv.prop("disabled", false)
			options.$chkUseDv.closest(".checkbox").show();
		}
	}

	// Init
	return Promise.resolve().then(() => {
		displayCheckbox();
		checkCheckbox();
		bindEvents();
	}).then(() => {
		return TrackingHelper({
			$id: options.$id,
			$dv: options.$dv,
			$btnAction: options.$btnAction,
			additionalTrackingFields: options.additionalTrackingFields,
			utils: options.utils
		});
	});
};

