SHOPFLOOR_OPERATION_NAME = "";
WORKFLOW_NAME = "";
CONTEXT_TAB = null;
CONTEXT_OBJECT = null;
CONFIGURATION_NAME = null;
ACTIVE_CONFIGURATION_OBJ = null;
TIMEZONE = null;
RIVER_EXPLORER = "";
homePage = null;
configPage = null;
sapPage = null;
simulationPage = null;
analyticsPage = null;
educationPage = null;
// This variable used in Attribute Set
ENTITY_BASED_KEY = null;
FILTER = {};
ReloadCount = 1;
IS_WOAPPROVER = false;
IS_WOCREATOR = false;

function stringToBoolean(string) {
    switch (string.toLowerCase()) {
        case "false":
        case "no":
        case "0":
        case "":
            return false;
        default:
            return true;
    }
}
sap.ui.jsview("problem.login", {
    getControllerName: function() {
        return "problem.login";
    },
    createContent: function(oController) {
        var view = this;
        var login_useridLable, login_useridTF, login_passwordLable, login_passwordTF, registerButton, login_loginButton;
        var login_mxLayout1 = null;
        var loginResponse1 = null;
        var loginResponse2 = null;
       
        createLoginComponents();
        
        function createLoginComponents() {
            login_useridLable = new sap.ui.commons.Label({
                text: "User ID:",
                labelFor: "userid"
            });
            login_useridTF = new sap.ui.commons.TextField('userid');
            login_useridTF.setTooltip("Enter User ID");
            login_passwordLable = new sap.ui.commons.Label({
                text: "Password:",
                labelFor: "password"
            });
            login_passwordTF = new sap.ui.commons.PasswordField('password');
            loginResponse1 = new sap.ui.commons.TextView({
                text: "",
                id: 'loginResponse1',
            });
            login_passwordTF.attachChange(focusLoginButton);
            loginResponse2 = new sap.ui.commons.TextView({
                text: "",
                id: 'loginResponse2',
            });
            login_loginButton = new sap.ui.commons.Button('loginButton', {
                text: "Login",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: authenticate
            });
            login_passwordTF.attachChange(function() {
                login_loginButton.focus();
            });
            var OldPassword = new sap.ui.commons.Label({
                text: "Old Password:",
                labelFor: "Old PasswordTV"
            });
            var OldPasswordTV = new sap.ui.commons.TextField();
            var newPassword = new sap.ui.commons.Label({
                text: "New Password:",
                labelFor: "newPasswordTV"
            });
            var welcome = new sap.ui.commons.Label({
                text: "WELCOME TO USER ",
                labelFor: "welcome"
            });
            welcome.setDesign(sap.ui.commons.LabelDesign.Bold);
            var newPasswordTV = new sap.ui.commons.TextField();
            var passwordDialog = new sap.ui.commons.Dialog();
            passwordDialog.setKeepInWindow(true);
            passwordDialog.setWidth("320px");
            passwordDialog.setHeight("200px");
            passwordDialog.setTitle("Change Password");
            passwordDialog.setAutoClose(true);
            passwordDialog.addButton(buttonClose);
            passwordDialog.setDefaultButton(buttonClose);
            var buttonClose = new sap.ui.commons.Button({
                text: "Close",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: closeDialog
            });

            function closeDialog(oControlEvent) {
                oControlEvent.getSource().getParent().close();
            }
            passwordDialog.addButton(buttonClose);
            var passwordDialogLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '280px',
                columns: 2,
                widths: ['80px', '160px']
            });
            passwordDialogLayout.createRow(OldPassword, OldPasswordTV);
            passwordDialogLayout.createRow(newPassword, newPasswordTV);
            passwordDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell());
            passwordDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell());
            passwordDialog.addContent(passwordDialogLayout);

            function changePassword() {
                var data = {};
                var createJSONData = {};
                data.EntityName = "SupportUserDetails";
                data.Password = OldPasswordTV.getValue();
                data.newPassword = newPasswordTV.getValue();
                data.schemaName = schemaPackName;
                data.cdsName = cdsName;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    UserName: login_useridTF.getValue()
                };
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/report_problem/passwordChange.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    success: function(data) {
                        alert(data);
                    }
                });
            }
            registerButton = new sap.ui.commons.Button({
                text: "New User",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    processNewUser();
                    
                }
            });
            login_mxLayout1 = new sap.ui.commons.layout.MatrixLayout({
                id: "login_mxLayout1",
                layoutFixed: true,
                width: '100%',
                columns: 5,
                widths: ['100px', '180px', '200px', '200px', '100px']
            });
            login_mxLayout1.createRow('', welcome);
            login_mxLayout1.createRow(login_useridLable, login_useridTF, loginResponse1);
            login_mxLayout1.createRow(login_passwordLable, login_passwordTF, loginResponse2);
            var emptyCell = new sap.ui.commons.layout.MatrixLayoutCell("emptyCell");
            login_mxLayout1.createRow(registerButton, login_loginButton); //,submmitButton);
            login_mxLayout1.placeAt("content1");
            return login_mxLayout1;
            login_loginButton.focus();
        }

        function focusLoginButton() {
            login_loginButton.focus();
        }
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        
        function authenticate() {
                sap.ui.core.BusyIndicator.show(0);
                try {
                    var loginData = {};
                    loginData.schemaName = schemaPackName;
                    loginData.cdsName = cdsName;
                    var userid = login_useridTF.getValue();
                    
                    var password = login_passwordTF.getValue();
                    loginResponse1.setText("");
                    loginResponse2.setText("");
                    
                    if (userid == '') {
                        loginResponse1.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);
                        sap.ui.core.BusyIndicator.hide();
                    } else {
                        if (password == '') {
                            loginResponse2.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                            sap.ui.core.BusyIndicator.hide();
                        } else {
                            loginData.UserId = userid;
                            loginData.Password = password;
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
                                   
                                    processResponse(response, loginData);
                                },
                                error: function(response) {
                                    sap.ui.core.BusyIndicator.hide();
                                    mbox("ERROR", "Error While Logging", response.responseText);
                                                                    },
                            });
                        }
                    }
                } catch (exception) {
                    
                }
            }
        function processResponse(result, loginData) {
            if (typeof result === "undefined") {
                loginResponse2.setText("Soming went wrong...Check with Administrator");
                console.log("Soming went wrong...Check with Administrator");
            } else if (result == "") {
                loginResponse2.setText("Login Failed: Invalid password");
            } else {
                var resultArray = result.split(";");
                if (resultArray[0] === "Login Success") {
                    function loginActiveStatus() {
                            var createJSONData = {};
                            createJSONData.EntityName = "ApplicationUser";
                            createJSONData.EntityName = "SupportUserDetails";
                            createJSONData.KeyData = {
                                UserId: login_useridTF.getValue(),
                                UserName: login_userNameTF.getValue()
                            };
                            createJSONData.schemaName = schemaPackName;
                            createJSONData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/login/LoginServiceUpdate.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(createJSONData),
                                dataType: "json",
                                success: function(response) {
                                    console.log("LoginStatus", response);
                                }
                            });
                        }
                        
                    var idleTime = 0;

                    function timerIncrement() {
                        idleTime = idleTime + 1;
                        if (idleTime > 10) { // 20 minutes
                            logoutAndRefresh();
                            window.location.href = window.location.href;
                        }
                    }
                    $(document).ready(function() {
                        var idleInterval = setInterval(timerIncrement, 60000); // 1 minute
                        $(this).mousemove(function(e) {
                            idleTime = 0;
                        });
                        $(this).keypress(function(e) {
                            idleTime = 0;
                        });
                    });
                    console.log("Login success and redirecting to appuser view");
                    sessionUserId = loginData.UserId;
                    sessionPassword = loginData.Password
                    oApplicationHeader.setDisplayLogoff(true);
                    oApplicationHeader.setUserName("Mr. " + sessionUserId);
                   
                    oApplicationHeader.attachLogoff(function() {
                        window.location.href = window.location.href;
                    });
                    sessionId = resultArray[1];
                    console.log("sessionId", sessionId);
                    getActiveConfigurationObj();
                   
                    login_mxLayout1.removeAllRows();
                    iTabStrip = new sap.ui.commons.TabStrip();
                    iTabStrip.attachClose(function(oEvent) {
                        var oTabStrip = oEvent.oSource;
                        oTabStrip.closeTab(oEvent.getParameter("index"));
                    });
                  
                    designerTab = new sap.ui.commons.Tab();
                    designerTab.setTitle(new sap.ui.core.Title({
                        text: "Designer",
                        icon: "images/pencil.png"
                    }));
                    problemTab = new sap.ui.commons.Tab();
                    problemTab.setTitle(new sap.ui.core.Title({
                        text: "Problem",
                        icon: "images/pencil.png"
                    }));
                    educationTab = new sap.ui.commons.Tab();
                    educationTab.setTitle(new sap.ui.core.Title({
                        text: "Track Problem",
                        icon: "images/pencil.png"
                    }));
                    solutionTab = new sap.ui.commons.Tab();
                    solutionTab.setTitle(new sap.ui.core.Title({
                        text: "Solution",
                        icon: "images/pencil.png"
                    }));
                    analyticsTab = new sap.ui.commons.Tab();
                    analyticsTab.setTitle(new sap.ui.core.Title({
                        text: "Analytics",
                        icon: "images/chart.png"
                    }));
                    operationsTab = new sap.ui.commons.Tab();
                    
                    if (sessionUserId == 'admin' || sessionUserId != 'admin') {
                        homePage = sap.ui.view({
                            viewName: "problem.base.designer.home.app_home",
                            type: sap.ui.core.mvc.ViewType.JS
                        });
                        designerTab.addContent(homePage);
                        iTabStrip.addTab(designerTab);
                        problemPage = sap.ui.view({
                            viewName: "problem.problem_main",
                            type: sap.ui.core.mvc.ViewType.JS
                        });
                        problemTab.addContent(problemPage);
                        iTabStrip.addTab(problemTab);
                        attachNewPenal();
                       
                        solutionPage = sap.ui.view({
                            viewName: "problem.solution_main",
                            type: sap.ui.core.mvc.ViewType.JS
                        });
                        solutionTab.addContent(solutionPage);
                        iTabStrip.addTab(solutionTab);
                        attachNewPenal();
                        analyticsPage = sap.ui.view({
                            viewName: "problem.base.analytics.analytics_main",
                            type: sap.ui.core.mvc.ViewType.JS
                        });
                        analyticsTab.addContent(analyticsPage);
                        iTabStrip.addTab(analyticsTab);
                        attachNewPenal();
                    }
                    var element = document.getElementById("content1");
                    element.outerHTML = "";
                    delete element;
                } else {
                    if (result === 'Login Failed: invalid user id') {
                        loginResponse1.setText(ValidationMessages.ATA_002_INVALID_USER_ID);
                        loginResponse2.setText('');
                    }
                    if (result === 'Login Failed: invalid password') {
                        loginResponse2.setText(ValidationMessages.ATA_003_INCORRECT_PASSWORD);
                        loginResponse1.setText('');
                    }
                    if (result === 'Your last session is active and Please wait for 3 mins and try again.') {
                        loginResponse2.setText(result);
                    }
                    console.log(result);
                    sap.ui.core.BusyIndicator.hide();
                }
            }
        }

        function getActiveConfigurationObj() {
            var viewData = {};
            viewData.EntityName = "Configuration";
            viewData.Condition = [{
                ColumnName: "ConfigurationStatus",
                Value: "TRUE"
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                async: false,
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log("Active Configutation is " + data);
                    if (data != null && data.length > 0) {
                        ACTIVE_CONFIGURATION_OBJ = data[0];
                        CONFIGURATION_NAME = ACTIVE_CONFIGURATION_OBJ.ConfigurationName;
                        console.log("Active Configutation Name is " + CONFIGURATION_NAME);
                        console.log("Active TimeZone Configutation Name is " + ACTIVE_CONFIGURATION_OBJ.TimeZone);
                    } else {
                        console.log("Configutation Name is not set and value is " + CONFIGURATION_NAME);
                    }
                }
            });
        }

        function processNewUser() {
                login_mxLayout1.removeAllRows();
                iTabStrip = new sap.ui.commons.TabStrip();
                iTabStrip.attachClose(function(oEvent) {
                    var oTabStrip = oEvent.oSource;
                    oTabStrip.closeTab(oEvent.getParameter("index"));
                });
                newUserTab = new sap.ui.commons.Tab();
                newUserTab.setTitle(new sap.ui.core.Title({
                    text: "New User",
                    icon: "images/pencil.png"
                }));
                operationsTab = new sap.ui.commons.Tab();
                newUserPage = sap.ui.view({
                    viewName: "problem.UserRegister",
                    type: sap.ui.core.mvc.ViewType.JS
                });
                newUserTab.addContent(newUserPage);
                iTabStrip.addTab(newUserTab);
                attachNewPenal();
                var element = document.getElementById("content1");
                element.outerHTML = "";
                delete element;
                newPassTab = new sap.ui.commons.Tab();
                newPassTab.setTitle(new sap.ui.core.Title({
                    text: "PassWord Change",
                    icon: "images/pencil.png"
                }));
                operationsTab = new sap.ui.commons.Tab();
                newPassUserPage = sap.ui.view({
                    viewName: "problem.UserPasswordChange",
                    type: sap.ui.core.mvc.ViewType.JS
                });
                newPassTab.addContent(newPassUserPage);
                iTabStrip.addTab(newPassTab);
                attachNewPenal(); //
            }
            //	}
        function removingDuplicates(arr) {
            var tmp = [];
            for (var i = 0; i < arr.length; i++) {
                if (tmp.indexOf(arr[i]) == -1) {
                    tmp.push(arr[i]);
                }
            }
            return tmp;
        }

        function attachNewPenal() {
            panel = sap.ui.getCore().byId("idContainer");
            panel.setTitle(new sap.ui.core.Title({
                text: "Application Home "
            }));
            panel.setCollapsed(false);
            panel.removeAllContent();
            panel.addContent(iTabStrip);
        }

        function attachNewPenal1() {
                panel = sap.ui.getCore().byId("idContainer");
                panel.setTitle(new sap.ui.core.Title({
                    text: "Application Home "
                }));
                panel.setCollapsed(false);
                panel.addContent(iTabStrip);
            }
        return login_mxLayout1;
    }
});
Array.prototype.removeOtherValue = function(name, value) {
    var array = $.map(this, function(v, i) {
        return v[name] !== value ? null : v;
    });
    this.length = 0; // clear original array
    this.push.apply(this, array); // push all elements except the one we want
};