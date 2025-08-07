SHOPFLOOR_OPERATION_NAME = "";
WORKFLOW_NAME = "";
CONTEXT_TAB = null;
CONTEXT_OBJECT = null;
CONFIGURATION_NAME = null;
ACTIVE_CONFIGURATION_OBJ = null;
RIVER_EXPLORER = "";
ENTITY_BASED_KEY = null;
FILTER = {};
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
sap.ui.jsview("problem.base.designer.home.login_varat", {
    getControllerName: function() {
        return "problem.base.designer.home.login_varat";
    },
    createContent: function(oController) {
        // Create the login form
        var view = this;
        var login_useridLable, login_useridTF, login_passwordLable, login_passwordTF;
        var login_mxLayout1 = null;
        var loginResponse1 = null;
        var loginResponse2 = null;
        login_mxLayout1 = new sap.ui.commons.layout.MatrixLayout({});
        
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
            login_loginButton = new sap.ui.commons.Button({
                text: "Login",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: authenticate
            });
        }

        function focusLoginButton() {
                login_loginButton.focus();
            }
          
        function authenticate() {
                var loginData = {
                    "UserId": "Varathan",
                    "Password": "varat"
                };
                var result = "Login Success;10001567";
                processResponse(result, loginData);
            }
        function processResponse(result, loginData) {
            if (typeof result === "undefined") {
                loginResponse2.setText("Soming went wrong...Check with Administrator");
                console.log("Soming went wrong...Check with Administrator");
            } else {
                var resultArray = result.split(";");
                if (resultArray[0] === "Login Success") {
                    console.log("Login seccess and redirecting to appuser view");
                    sessionUserId = loginData.UserId;
                    oApplicationHeader.setDisplayLogoff(true);
                    oApplicationHeader.setUserName("Mr. " + sessionUserId);
                    oApplicationHeader.attachLogoff(logoutAndRefresh);
                    sessionId = resultArray[1];
                    console.log("sessionId", sessionId);
                    var viewData = {};
                    viewData.EntityName = "Configuration";
                    viewData.Condition = [{
                        ColumnName: "ConfigurationStatus",
                        Value: "TRUE"
                    }];
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName 	 = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                            } else {
                                console.log("Configutation Name is not set and value is " + CONFIGURATION_NAME);
                            }
                           
                            var contextData = {};
                            contextData.EntityName = "Context";
                            contextData.Condition = [{
                                ColumnName: "EmployeeName",
                                Value: sessionUserId
                            }];
                            contextData.OrderBy = [{
                                ColumnName: "ContextId",
                                Desc: true
                            }];
                            contextData.Limit = 1;
                            contextData.schemaName = schemaPackName;
                            contextData.cdsName 	 = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(contextData),
                                dataType: "json",
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(resultJSON) {
                                    console.log('getContextByEmployeeName=', resultJSON);
                                    iTabStrip = new sap.ui.commons.TabStrip();
                                    iTabStrip.attachClose(function(oEvent) {
                                        var oTabStrip = oEvent.oSource;
                                        oTabStrip.closeTab(oEvent.getParameter("index"));
                                    });
                                    homePage = sap.ui.view({
                                        viewName: "problem.base.designer.home.app_home",
                                        type: sap.ui.core.mvc.ViewType.JS
                                    });
                                    configPage = sap.ui.view({
                                        viewName: "problem.base.config.config_main",
                                        type: sap.ui.core.mvc.ViewType.JS
                                    });
                                    sapPage = sap.ui.view({
                                        viewName: "problem.base.sap.sap_main",
                                        type: sap.ui.core.mvc.ViewType.JS
                                    });
                                    simulationPage = sap.ui.view({
                                        viewName: "problem.base.simulation.simulation_main",
                                        type: sap.ui.core.mvc.ViewType.JS
                                    });
                                    analyticsPage = sap.ui.view({
                                        viewName: "problem.base.analytics.analytics_main",
                                        type: sap.ui.core.mvc.ViewType.JS
                                    });
                                    contextPage = sap.ui.view({
                                        viewName: "problem.base.designer.context.context",
                                        type: sap.ui.core.mvc.ViewType.JS
                                    });
                                    designerTab = new sap.ui.commons.Tab();
                                    designerTab.setTitle(new sap.ui.core.Title({
                                        text: "DESIGNER",
                                        icon: "images/pencil.png"
                                    }));
                                    configTab = new sap.ui.commons.Tab();
                                    configTab.setTitle(new sap.ui.core.Title({
                                        text: "CONFIGURATION",
                                        icon: "images/configuration.png"
                                    }));
                                    sapTab = new sap.ui.commons.Tab();
                                    sapTab.setTitle(new sap.ui.core.Title({
                                        text: "ERP",
                                        icon: "images/erp.png"
                                    }));
                                    simulationTab = new sap.ui.commons.Tab();
                                    simulationTab.setTitle(new sap.ui.core.Title({
                                        text: "SIMULATION",
                                        icon: "images/simulation.png"
                                    }));
                                    analyticsTab = new sap.ui.commons.Tab();
                                    analyticsTab.setTitle(new sap.ui.core.Title({
                                        text: "ANALYTICS",
                                        icon: "images/chart.png"
                                    }));
                                    CONTEXT_TAB = new sap.ui.commons.Tab();
                                    CONTEXT_TAB.setTitle(new sap.ui.core.Title({
                                        text: "CONTEXT",
                                        icon: "images/select.png"
                                    }));
                                    operationsTab = new sap.ui.commons.Tab();
                                    if (sessionUserId == 'Varathan') {
                                        IS_WOAPPROVER = true;
                                        IS_WOCREATOR = true;
                                        designerTab.addContent(homePage);
                                        configTab.addContent(configPage);
                                        sapTab.addContent(sapPage);
                                        simulationTab.addContent(simulationPage);
                                        analyticsTab.addContent(analyticsPage);
                                        iTabStrip.addTab(designerTab);
                                        iTabStrip.addTab(configTab);
                                        iTabStrip.addTab(analyticsTab);
                                        iTabStrip.addTab(sapTab);
                                        iTabStrip.addTab(simulationTab);
                                        if (resultJSON == "") {
                                            sap.ui.core.BusyIndicator.hide();
                                            CONTEXT_OBJECT = null;
                                            SHOPFLOOR_OPERATION_NAME = "";
                                            WORKFLOW_NAME = "";
                                            configNameGlobal = "";
                                            operationsPage = sap.ui.view({
                                                viewName: "problem.base.shopfloor.shopfloor",
                                                type: sap.ui.core.mvc.ViewType.JS
                                            });
                                            operationsTab.setTitle(new sap.ui.core.Title({
                                                text: "SHOP FLOOR [ " + SHOPFLOOR_OPERATION_NAME + " ] [ " + CONFIGURATION_NAME + " ]",
                                                icon: "images/shopping.png"
                                            }));
                                            operationsTab.addContent(operationsPage);
                                            iTabStrip.addTab(operationsTab);
                                            attachNewPenal();
                                        } else {
                                            sap.ui.core.BusyIndicator.hide();
                                            CONTEXT_OBJECT = resultJSON[0];
                                            SHOPFLOOR_OPERATION_NAME = CONTEXT_OBJECT.OperationName;
                                            WORKFLOW_NAME = CONTEXT_OBJECT.WorkFlowName;
                                            configNameGlobal = CONFIGURATION_NAME;
                                            operationsPage = sap.ui.view({
                                                viewName: "problem.base.shopfloor.shopfloor",
                                                type: sap.ui.core.mvc.ViewType.JS
                                            });
                                            operationsTab.setTitle(new sap.ui.core.Title({
                                                text: "SHOP FLOOR [ " + SHOPFLOOR_OPERATION_NAME + " ] [ " + CONFIGURATION_NAME + " ]",
                                                icon: "images/shopping.png"
                                            }));
                                            operationsTab.addContent(operationsPage);
                                            iTabStrip.addTab(operationsTab);
                                            attachNewPenal();
                                        }
                                    } else {
                                      
                                        var rolesData = {};
                                        rolesData.EntityName = "ConfigurationValues";
                                        rolesData.Condition = [{
                                            ColumnName: "EntityName",
                                            Value: sessionUserId
                                        }, {
                                            ColumnName: "ConfigurationName",
                                            Value: CONFIGURATION_NAME
                                        }, {
                                            ColumnName: "ConfigurationAttribute.AttributeName",
                                            Value: "Roles"
                                        }];
                                        rolesData.OrderBy = [{
                                            ColumnName: "EntityName",
                                            Desc: true
                                        }];
                                        rolesData.Projection = {
                                            AttributeValues: true
                                        };
                                        rolesData.schemaName = schemaPackName;
                                        rolesData.cdsName 	 = cdsName;
                                        
                                        $.ajax({
                                            type: "POST",
                                            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                            contentType: "application/json",
                                            data: JSON.stringify(rolesData),
                                            dataType: "json",
                                            beforeSend: function(data) {
                                                sap.ui.core.BusyIndicator.show(0);
                                            },
                                            complete: function(data) {
                                                sap.ui.core.BusyIndicator.hide();
                                            },
                                            success: function(rolesresultJSON) {
                                                if (rolesresultJSON.length > 0) {
                                                    var Privileges = rolesresultJSON[0].AttributeValues.toString().split(";");
                                                    var privData = {};
                                                    privData.EntityName = "ConfigurationValues";
                                                    privData.Condition = [{
                                                        ColumnName: "EntityName",
                                                        Value: Privileges
                                                    }, {
                                                        ColumnName: "ConfigurationAttribute.AttributeName",
                                                        Value: "Privileges"
                                                    }];
                                                    privData.OrderBy = [{
                                                        ColumnName: "EntityName",
                                                        Desc: true
                                                    }];
                                                    privData.Projection = {
                                                        AttributeValues: true
                                                    };
                                                    privData.schemaName = schemaPackName;
                                                    privData.cdsName 	 = cdsName;
                                                    
                                                    $.ajax({
                                                        type: "POST",
                                                        url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                                        contentType: "application/json",
                                                        data: JSON.stringify(privData),
                                                        dataType: "json",
                                                        beforeSend: function(data) {
                                                            sap.ui.core.BusyIndicator.show(0);
                                                        },
                                                        complete: function(data) {
                                                            sap.ui.core.BusyIndicator.hide();
                                                        },
                                                        success: function(privresultJSON) {
                                                            if (privresultJSON.length > 0) {
                                                                var arr = [];
                                                                for (var i = 0; i < privresultJSON.length; i++) {
                                                                    var rolesval = privresultJSON[i].AttributeValues.toString().split(";");
                                                                    for (var j = 0; j < rolesval.length - 1; j++) arr[arr.length] = rolesval[j];
                                                                }
                                                                var roles = removingDuplicates(arr);
                                                                for (var rolesvalue = 0; rolesvalue < roles.length; rolesvalue++) {
                                                                    console.log("role", roles[rolesvalue]);
                                                                    switch (roles[rolesvalue]) {
                                                                        case "Designer":
                                                                            {
                                                                             
                                                                                designerTab.addContent(homePage);
                                                                                iTabStrip.addTab(designerTab);
                                                                                break;
                                                                            }
                                                                        case "Analytics":
                                                                            {
                                                                             
                                                                                analyticsTab.addContent(analyticsPage);
                                                                                iTabStrip.addTab(analyticsTab);
                                                                                break;
                                                                            }
                                                                        case "Configuration":
                                                                            {
                                                                               
                                                                                configTab.addContent(configPage);
                                                                                iTabStrip.addTab(configTab);
                                                                                break;
                                                                            }
                                                                        case "ERP":
                                                                            {
                                                                                
                                                                                sapTab.addContent(sapPage);
                                                                                iTabStrip.addTab(sapTab);
                                                                                break;
                                                                            }
                                                                        case "ShopFloor":
                                                                            {
                                                                                if (resultJSON == null || resultJSON.length == 0) {
                                                                                    CONTEXT_OBJECT = null;
                                                                                    SHOPFLOOR_OPERATION_NAME = "";
                                                                                    WORKFLOW_NAME = "";
                                                                                    configNameGlobal = "";
                                                                                    operationsPage = sap.ui.view({
                                                                                        viewName: "problem.base.shopfloor.shopfloor",
                                                                                        type: sap.ui.core.mvc.ViewType.JS
                                                                                    });
                                                                                  
                                                                                    operationsTab.setTitle(new sap.ui.core.Title({
                                                                                        text: "SHOP FLOOR [ " + SHOPFLOOR_OPERATION_NAME + " ] [ " + CONFIGURATION_NAME + " ]",
                                                                                        icon: "images/shopping.png"
                                                                                    }));
                                                                                    operationsTab.addContent(operationsPage);
                                                                                    iTabStrip.addTab(operationsTab);
                                                                                
                                                                                } else {
                                                                                    CONTEXT_OBJECT = resultJSON[0];
                                                                                    SHOPFLOOR_OPERATION_NAME = CONTEXT_OBJECT.OperationName;
                                                                                    WORKFLOW_NAME = CONTEXT_OBJECT.WorkFlowName;
                                                                                    configNameGlobal = CONFIGURATION_NAME;
                                                                               
                                                                                    operationsPage = sap.ui.view({
                                                                                        viewName: "problem.base.shopfloor.shopfloor",
                                                                                        type: sap.ui.core.mvc.ViewType.JS
                                                                                    });
                                                                                    operationsTab.setTitle(new sap.ui.core.Title({
                                                                                        text: "SHOP FLOOR [ " + SHOPFLOOR_OPERATION_NAME + " ] [ " + CONFIGURATION_NAME + " ]",
                                                                                        icon: "images/shopping.png"
                                                                                    }));
                                                                                    operationsTab.addContent(operationsPage);
                                                                                    iTabStrip.addTab(operationsTab);
                                                                               
                                                                                }
                                                                                break;
                                                                            }
                                                                        case "Simulation":
                                                                            {
                                                                          
                                                                                simulationTab.addContent(simulationPage);
                                                                                iTabStrip.addTab(simulationTab);
                                                                                break;
                                                                            }
                                                                        case "WOApprover":
                                                                            {
                                                                                IS_WOAPPROVER = true;
                                                                                break;
                                                                            }
                                                                        case "WOCreator":
                                                                            {
                                                                                IS_WOCREATOR = true;
                                                                                break;
                                                                            }
                                                                        default:
                                                                            break;
                                                                    }
                                                                }
                                                                sap.ui.core.BusyIndicator.hide();
                                                                attachNewPenal();
                                                            } else {
                                                                sap.ui.commons.MessageBox.alert("No Value Found against Privileges");
                                                            }
                                                        },
                                                        error: function(response) {
                                                            console.log("Request Failed==>", response);
                                                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                                            else ServerResponse.setText("Invalid Service Name");
                                                        },
                                                    });
                                                } else sap.ui.commons.MessageBox.alert("No Value Found against ConfigurationName:" + CONFIGURATION_NAME);
                                            },
                                            error: function(response) {
                                                console.log("Request Failed==>", response);
                                                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                                else ServerResponse.setText("Invalid Service Name");
                                            },
                                        });
                                    }
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                    if (response.responseText.indexOf('<html>') == -1) 
                                    	ServerResponse.setText(JSON.stringify(response.responseText));
                                    else ServerResponse.setText("Invalid Service Name");
                                },
                            });
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) 
                            	ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                    if (result === 'Login Failed: invalid user id') {
                        loginResponse1.setText(ValidationMessages.ATA_002_INVALID_USER_ID);
                        loginResponse2.setText('');
                    } else {
                        loginResponse2.setText(ValidationMessages.ATA_003_INCORRECT_PASSWORD);
                        loginResponse1.setText('');
                    }
                    console.log(result);
                    sap.ui.core.BusyIndicator.hide();
                }
            }
        }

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
        return login_mxLayout1;
    }
});
Array.prototype.removeOtherValue = function(name, value) {
    var array = $.map(this, function(v, i) {
        return v[name] !== value ? null : v;
    });
    this.length = 0; 
    this.push.apply(this, array); 
    // to delete
};
// this function is use to logout the application.
function logoutAndRefresh() {
    var createJSONData = {};
    console.log("sessionId-", sessionId);
    createJSONData.EntityName = "LoginSessionDetails";
    createJSONData.KeyData = {
        SessionId: sessionId
    };
    createJSONData.schemaName = schemaPackName;
    createJSONData.cdsName 	 = cdsName;
    
    $.ajax({
        type: "POST",
        url: "/" + schemaPackName + "/xsds/login/LogoutService.xsjs",
        contentType: "application/json",
        data: JSON.stringify(createJSONData),
        dataType: "json",
        beforeSend: function(data) {
            sap.ui.core.BusyIndicator.show(0);
        },
        complete: function(data) {
            sap.ui.core.BusyIndicator.hide();
        },
        success: function(response) {
            console.log("Result==>", response);
            sessionId = '';
            sessionUserId = '';
            sap.ui.getCore().applyChanges();
            document.location.reload(true);
        }
    });
}