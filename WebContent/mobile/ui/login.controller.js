sap.ui.controller("app.view.login", {


	onSubmit: function() {

		var userData = {FirstName: 'Admin', LastName: ' User', UserId: 'admin', Password: 'admin'};

		var view = this.getView();
		var xcsrfToken = '';
		view.getModel().refreshSecurityToken(function(data, response) {
			xcsrfToken = response.headers["x-csrf-token"];
		},
		function() {},
		false);

		// add x-csrf-token in headers
		$.ajax({
			type: "POST",
			url: "/com/atachi/base/xsdsServices/loginService.xsjs",
			headers: {
				'x-csrf-token': xcsrfToken
			},
			contentType: "application/json",
			data: JSON.stringify(userData),
			dataType: "json",
			success: function(data) {
				view.getModel().refresh();
				console.log("Service response=",data);
			},

		});


	}


});