sap.ui.controller("problem.login", {
    /**
     * Called when a controller is instantiated and its View controls (if available) are already created.
     * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
     * @memberOf reportproblem.login
     */
    //	onInit: function() {
    //
    //	},
    /**
     * Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
     * (NOT before the first rendering! onInit() is used for that one!).
     * @memberOf reportproblem.login
     */
    //	onBeforeRendering: function() {
    //
    //	},
    /**
     * Called when the View has been rendered (so its HTML is part of the document). Post-rendering manipulations of the HTML could be done here.
     * This hook is the same one that SAPUI5 controls get after being rendered.
     * @memberOf reportproblem.login
     */
    //	onAfterRendering: function() {
    //
    //	},
    /**
     * Called when the Controller is destroyed. Use this one to free resources and finalize activities.
     * @memberOf reportproblem.login
     */
    //	onExit: function() {
    //
    //	}
    authenticate: function(login_useridTF, login_passwordTF, loginResponse1, loginResponse2) {
        try {
            var loginData = {};
            var userid = login_useridTF.getValue();
            var password = login_passwordTF.getValue();
            loginResponse1.setText("");
            loginResponse2.setText("");
            if (userid == '') {
                loginResponse1.setText("User ID field is empty");
            } else {
                if (password == '') {
                    loginResponse2.setText("Password field is empty");
                } else {
                    sessionUserId = userid;
                    console.log("sessionUserId in login Controller: " + sessionUserId);
                    loginData.UserId = userid;
                    loginData.Password = password;
                    loginData.schemaName = schemaPackName;
                    loginData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/login/loginService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(loginData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(response) {
                            sap.ui.core.BusyIndicator.hide();
                            console.log('In login.control');
                            var problemView = sap.ui.view({
                                viewName: "problem.ReportProblemMenu",
                                type: sap.ui.core.mvc.ViewType.JS
                            });
                            oApplicationHeader.setDisplayLogoff(true);
                            oApplicationHeader.setUserName("Mr. " + sessionUserId);
                            oApplicationHeader.setLogoSrc("images/NGIMES_2.png");
                            homePanel.removeAllContent();
                            homePanel.addContent(problemView);
                        },
                        error: function(response) {
                            sap.ui.core.BusyIndicator.hide();
                            mbox("ERROR", "Error While Logging In", response.responseText);
                        },
                    });
                }
            }
        } catch (exception) {
            log.error("$$NGIMES$$: Got Exception inauthenticate() in login view and error is" + exception.message);
        }
    }
});