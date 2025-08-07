SHOPFLOOR_OPERATION_NAME 		= "";
WORKFLOW_NAME 					= "";
SHOPFLOOR_EQUIPMENT_NAME 		= "";
SHOPFLOOR_SHIFT 				= "";
CONTEXT_TAB 					= null;
CONTEXT_OBJECT 					= null;
CONFIGURATION_NAME 				= null;
ACTIVE_CONFIGURATION_OBJ 		= null;
TIMEZONE 						= null;
RIVER_EXPLORER 					= "";
homePage 						= null;
configPage 						= null;
sapPage 						= null;
simulationPage 					= null;
analyticsPage 					= null;
educationPage 					= null;
OnlineDocumentsPage 			= null;

ENTITY_BASED_KEY 				= null;
FILTER 							= {};
ReloadCount 					= 1;
IS_WOAPPROVER 					= false;
IS_WOCREATOR 					= false;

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
sap.ui.jsview("com.atachi.base.designer.home.login", {
    getControllerName: function() {
        return "com.atachi.base.designer.home.login";
    },
    createContent: function(oController) {
        var view = this;
        var login_useridLable, login_useridTF, login_passwordLable, login_passwordTF, login_loginButton;
        var login_mxLayout1 = null;
        var loginResponse1 = null;
        var loginResponse2 = null;
        createLoginComponents();
        function createLoginComponents() {
            login_useridLable = new sap.ui.commons.Label({
                text		: "User ID:",
                labelFor	: "userid"
            });
            login_useridTF = new sap.ui.commons.TextField('userid');
            login_useridTF.setTooltip("Enter User ID");
            login_passwordLable = new sap.ui.commons.Label({
                text		: "Password:",
                labelFor	: "password"
            });
            login_passwordTF = new sap.ui.commons.PasswordField('password');
            loginResponse1 = new sap.ui.commons.TextView({
                text	: "",
                id		: 'loginResponse1',
            });
            login_passwordTF.attachChange(focusLoginButton);
            loginResponse2 = new sap.ui.commons.TextView({
                text	: "",
                id		: 'loginResponse2',
            });
            login_loginButton = new sap.ui.commons.Button('loginButton', {
                text	: "Login",
                style	: sap.ui.commons.ButtonStyle.Accept,
                press	: authenticate
            });
            login_mxLayout1 = new sap.ui.commons.layout.MatrixLayout({
                id				: "login_mxLayout1",
                layoutFixed		: true,
                width			: '100%',
                columns			: 5,
                widths			: ['100px', '180px', '200px', '200px', '100px']
            });
            login_mxLayout1.createRow(login_useridLable, login_useridTF, loginResponse1);
            login_mxLayout1.createRow(login_passwordLable, login_passwordTF, loginResponse2);
            var emptyCell = new sap.ui.commons.layout.MatrixLayoutCell("emptyCell");
            login_mxLayout1.createRow(emptyCell, login_loginButton);
            login_mxLayout1.placeAt("content1");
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
                            loginData.schemaName 		= schemaPackName;
                            loginData.cdsName 			= cdsName;
                            $.ajax({
                                type			: "POST",
                                url				: "/" + schemaPackName + "/xsds/login/loginService.xsjs",
                                contentType		: "application/json",
                                data			: JSON.stringify(loginData),
                                dataType		: "json",
                                beforeSend		: function(data) { sap.ui.core.BusyIndicator.show(0);},
                                complete: function(data) {sap.ui.core.BusyIndicator.hide();},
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
                            createJSONData.KeyData = {
                                UserId: login_useridTF.getValue()
                            };
                            createJSONData.schemaName 		= schemaPackName;
                            createJSONData.cdsName 			= cdsName;
                            $.ajax({
                                type			: "POST",
                                url				: "/" + schemaPackName + "/xsds/login/LoginServiceUpdate.xsjs",
                                contentType		: "application/json",
                                data			: JSON.stringify(createJSONData),
                                dataType		: "json",
                                success			: function(response) {console.log("LoginStatus", response);}
                            });
                        }
                    sessionUserId 			= loginData.UserId;
                    sessionPassword 		= loginData.Password
                    oApplicationHeader.setDisplayLogoff(true);
                    oApplicationHeader.setUserName("Mr./Mrs " + sessionUserId);
                    oApplicationHeader.attachLogoff(function() {
                        window.location.href = window.location.href;
                    });
                    sessionId = resultArray[1];
                    var viewData 				= {};
                    viewData.EntityName 		= "Configuration";
                    viewData.Condition 			= [{
                        ColumnName	: "ConfigurationStatus",
                        Value		: "TRUE"
                    }];
                    viewData.schemaName 		= schemaPackName;
                    viewData.cdsName 			= cdsName;
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(viewData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            if (data != null && data.length > 0) {
                                ACTIVE_CONFIGURATION_OBJ = data[0];
                                CONFIGURATION_NAME = ACTIVE_CONFIGURATION_OBJ.ConfigurationName;
                                console.log("Active Configutation Name is " + CONFIGURATION_NAME);
                            } else {
                                console.log("Configutation Name is not set and value is " + CONFIGURATION_NAME);
                            }
                            var contextData 				= {};
                            contextData.EntityName 			= "Context";
                            contextData.Condition 			= [{
                                ColumnName	: "EmployeeName",
                                Value		: sessionUserId
                            }];
                            contextData.OrderBy				= [{
                                ColumnName	: "ContextId",
                                Desc		: true
                            }];
                            contextData.Limit 				= "1";
                            contextData.schemaName 			= schemaPackName;
                            contextData.cdsName 			= cdsName;
                            $.ajax({
                                type			: "POST",
                                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                contentType		: "application/json",
                                data			: JSON.stringify(contextData),
                                dataType		: "json",
                                beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                                success			: function(resultJSON) {
                                    login_mxLayout1.removeAllRows();
                                    iTabStrip = new sap.ui.commons.TabStrip();
                                    iTabStrip.attachClose(function(oEvent) {
                                        var oTabStrip = oEvent.oSource;
                                        oTabStrip.closeTab(oEvent.getParameter("index"));
                                    });

                                    function pageLoad() {
                                        sap.ui.core.BusyIndicator.show(0);
                                        analyticsPage = sap.ui.view({
                                            viewName: "com.atachi.base.analytics.analytics_main",
                                            type: sap.ui.core.mvc.ViewType.JS
                                        });
                                        configPage = sap.ui.view({
                                            viewName: "com.atachi.base.config.config_main",
                                            type: sap.ui.core.mvc.ViewType.JS
                                        });
                                        homePage = sap.ui.view({
                                            viewName: "com.atachi.base.designer.home.app_home",
                                            type: sap.ui.core.mvc.ViewType.JS
                                        });
                                        sapPage = sap.ui.view({
                                            viewName: "com.atachi.base.sap.sap_main",
                                            type: sap.ui.core.mvc.ViewType.JS
                                        });
                                        simulationPage = sap.ui.view({
                                            viewName: "com.atachi.base.simulation.simulation_main",
                                            type: sap.ui.core.mvc.ViewType.JS
                                        });
                                        educationPage = sap.ui.view({
                                            viewName: "com.atachi.base.education.education_main",
                                            type: sap.ui.core.mvc.ViewType.JS
                                        });
                                        shopfloorPage = sap.ui.view({
                                            viewName: "com.atachi.base.shopfloor.shopfloor_main",
                                            type: sap.ui.core.mvc.ViewType.JS
                                        });
                                        OnlineDocumentsPage = sap.ui.view({
                                            viewName: "com.atachi.base.shopfloor.OnlineDocuments",
                                            type: sap.ui.core.mvc.ViewType.JS
                                        });
                                        analyticsTab.addContent(analyticsPage);
                                        configTab.addContent(configPage);
                                        designerTab.addContent(homePage);
                                        sapTab.addContent(sapPage);
                                        simulationTab.addContent(simulationPage);
                                        educationTab.addContent(educationPage);
                                        OnlineDocumentsTab.addContent(OnlineDocumentsPage);
                                        //shopfloorTab.addContent(shopfloorPage);								
                                        sap.ui.core.BusyIndicator.hide();
                                    }
                                    contextPage = sap.ui.view({
                                        viewName: "com.atachi.base.designer.context.context",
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
                                    shopfloorTab = new sap.ui.commons.Tab();
                                    shopfloorTab.setTitle(new sap.ui.core.Title({
                                        text: "SHOPFLOOR",
                                        icon: "images/simulation.png"
                                    }));
                                    CONTEXT_TAB = new sap.ui.commons.Tab();
                                    CONTEXT_TAB.setTitle(new sap.ui.core.Title({
                                        text: "CONTEXT",
                                        icon: "images/select.png"
                                    }));
                                    educationTab = new sap.ui.commons.Tab();
                                    educationTab.setTitle(new sap.ui.core.Title({
                                        text: "Education",
                                        icon: "images/pencil.png"
                                    }));
                                    OnlineDocumentsTab = new sap.ui.commons.Tab();
                                    OnlineDocumentsTab.setTitle(new sap.ui.core.Title({
                                        text: "OnlineDocuments",
                                        icon: "images/cloud.png"
                                    }));
                                    operationsTab = new sap.ui.commons.Tab();
                                    if (sessionUserId == 'admin') {
                                        IS_WOAPPROVER = true;
                                        IS_WOCREATOR = true;
                                        var viewData = {};
                                        viewData.EntityName = "Configuration";
                                        viewData.Condition = [{
                                            ColumnName: "ConfigurationStatus",
                                            Value: "TRUE"
                                        }];
                                        viewData.schemaName 		= schemaPackName;
                                        viewData.cdsName 			= cdsName;
                                        $.ajax({
                                            type			: "POST",
                                            url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                            contentType		: "application/json",
                                            data			: JSON.stringify(viewData),
                                            dataType		: "json",
                                            beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                            complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                                            success: function(data) {
                                               
                                                if (data != null && data.length > 0) {
                                                    ACTIVE_CONFIGURATION_OBJ = data[0];
                                                    CONFIGURATION_NAME = ACTIVE_CONFIGURATION_OBJ.ConfigurationName;
                                                    TIMEZONE = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                                                    console.log("Time_Zone" + TIMEZONE);
                                                    console.log("Active Configutation Name is " + CONFIGURATION_NAME);
                                                    if (resultJSON == "") {
                                                        sap.ui.core.BusyIndicator.hide();
                                                        CONTEXT_OBJECT 				= null;
                                                        SHOPFLOOR_OPERATION_NAME 	= "";
                                                        WORKFLOW_NAME 				= "";
                                                        configNameGlobal 			= "";
                                                        SHOPFLOOR_EQUIPMENT_NAME 	= "";
                                                        SHOPFLOOR_SHIFT 			= "";
                                                        operationsPage = sap.ui.view({
                                                            viewName	: "com.atachi.base.shopfloor.shopfloor_main",
                                                            type		: sap.ui.core.mvc.ViewType.JS
                                                        });
                                                        shopfloorTab.setTitle(new sap.ui.core.Title({
                                                            text: "SHOP FLOOR [ " + SHOPFLOOR_OPERATION_NAME + " ] [ " + CONFIGURATION_NAME + " ]",
                                                            icon: "images/shopping.png"
                                                        }));
                                                        shopfloorTab.addContent(operationsPage);
                                                        iTabStrip.addTab(shopfloorTab);
                                                        attachNewPenal();
                                                    } else {
                                                        sap.ui.core.BusyIndicator.hide();
                                                        CONTEXT_OBJECT 				= resultJSON[0];
                                                        SHOPFLOOR_OPERATION_NAME 	= CONTEXT_OBJECT.OperationName;
                                                        WORKFLOW_NAME 				= CONTEXT_OBJECT.WorkFlowName;
                                                        configNameGlobal 			= CONFIGURATION_NAME;
                                                        SHOPFLOOR_EQUIPMENT_NAME 	= CONTEXT_OBJECT.EquipmentName;
                                                        SHOPFLOOR_SHIFT 			= CONTEXT_OBJECT.Shift;
                                                        operationsPage = sap.ui.view({
                                                            viewName	: "com.atachi.base.shopfloor.shopfloor_main",
                                                            type		: sap.ui.core.mvc.ViewType.JS
                                                        });
                                                        shopfloorTab.setTitle(new sap.ui.core.Title({
                                                            text	: "SHOP FLOOR [ " + SHOPFLOOR_OPERATION_NAME + " ] [ " + CONFIGURATION_NAME + " ]",
                                                            icon	: "images/shopping.png"
                                                        }));
                                                        shopfloorTab.addContent(operationsPage);
                                                        iTabStrip.addTab(shopfloorTab);
                                                        attachNewPenal();
                                                    }
                                                    setTimeout(pageLoad, 800);
                                                    iTabStrip.addTab(analyticsTab);
                                                    iTabStrip.addTab(configTab);
                                                    iTabStrip.addTab(designerTab);
                                                    iTabStrip.addTab(sapTab);
                                                    iTabStrip.addTab(simulationTab);
                                                    iTabStrip.addTab(educationTab);
                                                    iTabStrip.addTab(OnlineDocumentsTab)
                                                } else {
                                                    homePage = sap.ui.view({
                                                        viewName	: "com.atachi.base.designer.home.app_home",
                                                        type		: sap.ui.core.mvc.ViewType.JS
                                                    });
                                                    designerTab.addContent(homePage);
                                                    iTabStrip.addTab(designerTab);
                                                    attachNewPenal();
                                                    sap.ui.core.BusyIndicator.hide();
                                                    mbox("INFO", "Active Configuration Not Available", "Please create Configuration object in Designer and set as Active.");
                                                }
                                            }
                                        });
                                       
                                    } else {
                                        IS_WOAPPROVER 		= true;
                                        IS_WOCREATOR 		= true;
                                        sap.ui.core.BusyIndicator.show(0);
                                        var rolesData 			= {};
                                        rolesData.EntityName 	= "ConfigurationValues";
                                        rolesData.Condition 	= [{
                                            ColumnName	: "EntityName",
                                            Value		: sessionUserId
                                        }, {
                                            ColumnName	: "ConfigurationName",
                                            Value		: CONFIGURATION_NAME
                                        }, {
                                            ColumnName	: "ConfigurationAttribute.AttributeName",
                                            Value		: "Roles"
                                        }];
                                        rolesData.OrderBy 		= [{
                                            ColumnName	: "EntityName",
                                            Desc		: true
                                        }];
                                        rolesData.Projection 	= {
                                            AttributeValues	: true
                                        };
                                        rolesData.schemaName 		= schemaPackName;
                                        rolesData.cdsName 			= cdsName;
                                        $.ajax({
                                            type				: "POST",
                                            url					: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                            contentType			: "application/json",
                                            data				: JSON.stringify(rolesData),
                                            dataType			: "json",
                                            beforeSend			: function(data) {sap.ui.core.BusyIndicator.show(0);},
                                            complete			: function(data) {sap.ui.core.BusyIndicator.hide();},
                                            success				: function(rolesresultJSON) {
                                                if (rolesresultJSON.length > 0) {
                                                    var Privileges = rolesresultJSON[0].AttributeValues.toString().split(";");
                                                    var privData 				= {};
                                                    privData.EntityName 		= "ConfigurationValues";
                                                    privData.Condition 			= [{
                                                        ColumnName	: "EntityName",
                                                        Value		: Privileges
                                                    }, {
                                                        ColumnName	: "ConfigurationAttribute.AttributeName",
                                                        Value		: "Privileges"
                                                    }];
                                                    privData.OrderBy 			= [{
                                                        ColumnName	: "EntityName",
                                                        Desc		: true
                                                    }];
                                                    privData.Projection 		= {
                                                        AttributeValues	: true
                                                    };
                                                    privData.schemaName 		= schemaPackName;
                                                    privData.cdsName 			= cdsName;
                                                    $.ajax({
                                                        type			: "POST",
                                                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                                        contentType		: "application/json",
                                                        data			: JSON.stringify(privData),
                                                        dataType		: "json",
                                                       
                                                        success			: function(privresultJSON) {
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
                                                                                setTimeout(function() {
                                                                                    iTabStrip.addTab(designerTab);
                                                                                }, 1500);
                                                                                break;
                                                                            }
                                                                        case "Analytics":
                                                                            {
                                                                                analyticsTab.addContent(analyticsPage);
                                                                                setTimeout(function() {
                                                                                    iTabStrip.addTab(analyticsTab);
                                                                                }, 1500);
                                                                                break;
                                                                            }
                                                                        case "Configuration":
                                                                            {
                                                                                configTab.addContent(configPage);
                                                                                setTimeout(function() {
                                                                                    iTabStrip.addTab(configTab);
                                                                                }, 1500);
                                                                                break;
                                                                            }
                                                                        case "ERP":
                                                                            {
                                                                                sapTab.addContent(sapPage);
                                                                                setTimeout(function() {
                                                                                    iTabStrip.addTab(sapTab);
                                                                                }, 1500);
                                                                                break;
                                                                            }
                                                                          
                                                                        case "ShopFloor":
                                                                            {
                                                                                var viewData = {};
                                                                                viewData.EntityName = "Configuration";
                                                                                viewData.Condition = [{
                                                                                    ColumnName: "ConfigurationStatus",
                                                                                    Value: "TRUE"
                                                                                }];
                                                                                
                                                                                viewData.schemaName = schemaPackName;
                                                                                viewData.cdsName    = cdsName;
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
                                                                                            TIMEZONE = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                                                                                            console.log("Time_Zone" + TIMEZONE);
                                                                                            console.log("Active Configutation Name is " + CONFIGURATION_NAME);
                                                                                            if (resultJSON == null || resultJSON.length == 0) {
                                                                                                CONTEXT_OBJECT = null;
                                                                                                SHOPFLOOR_OPERATION_NAME = "";
                                                                                                WORKFLOW_NAME = "";
                                                                                                configNameGlobal = "";
                                                                                                SHOPFLOOR_EQUIPMENT_NAME = "";
                                                                                                SHOPFLOOR_SHIFT = "";
                                                                                                operationsPage = sap.ui.view({
                                                                                                    viewName: "com.atachi.base.shopfloor.shopfloor_main",
                                                                                                    type: sap.ui.core.mvc.ViewType.JS
                                                                                                });
                                                                                                operationsTab.setTitle(new sap.ui.core.Title({
                                                                                                    text: "SHOP FLOOR [ " + SHOPFLOOR_OPERATION_NAME + " ] [ " + CONFIGURATION_NAME + " ]",
                                                                                                    icon: "images/shopping.png"
                                                                                                }));
                                                                                                shopfloorTab.addContent(operationsPage);
                                                                                                iTabStrip.addTab(shopfloorTab);
                                                                                              
                                                                                                attachNewPenal();
                                                                                            } else {
                                                                                                CONTEXT_OBJECT = resultJSON[0];
                                                                                                SHOPFLOOR_OPERATION_NAME = CONTEXT_OBJECT.OperationName;
                                                                                                WORKFLOW_NAME = CONTEXT_OBJECT.WorkFlowName;
                                                                                                configNameGlobal = CONFIGURATION_NAME;
                                                                                                SHOPFLOOR_EQUIPMENT_NAME = CONTEXT_OBJECT.EquipmentName;
                                                                                                SHOPFLOOR_SHIFT = CONTEXT_OBJECT.Shift;
                                                                                                operationsPage = sap.ui.view({
                                                                                                    viewName: "com.atachi.base.shopfloor.shopfloor_main",
                                                                                                    type: sap.ui.core.mvc.ViewType.JS
                                                                                                });
                                                                                                shopfloorTab.setTitle(new sap.ui.core.Title({
                                                                                                    text: "SHOP FLOOR [ " + SHOPFLOOR_OPERATION_NAME + " ] [ " + CONFIGURATION_NAME + " ]",
                                                                                                    icon: "images/shopping.png"
                                                                                                }));
                                                                                                shopfloorTab.addContent(operationsPage);
                                                                                                iTabStrip.addTab(shopfloorTab);
                                                                                                attachNewPenal();
                                                                                            }
                                                                                        } else {
                                                                                            mbox("INFO", "Active Configuration Not Available", "Please create Configuration object in Designer and set as Active.");
                                                                                        }
                                                                                    }
                                                                                });
                                                                                break;
                                                                            }
                                                                        case "Education":
                                                                            {
                                                                                educationTab.addContent(educationPage);
                                                                                setTimeout(function() {
                                                                                    iTabStrip.addTab(educationTab);
                                                                                }, 1500);
                                                                                break;
                                                                            }
                                                                        case "Simulation":
                                                                            {
                                                                                simulationTab.addContent(simulationPage);
                                                                                setTimeout(function() {
                                                                                    iTabStrip.addTab(simulationTab);
                                                                                }, 1500);
                                                                                break;
                                                                            }
                                                                        case "OnlineDocuments":
                                                                            {
                                                                                OnlineDocumentsTab.addContent(OnlineDocumentsPage);
                                                                                setTimeout(function() {
                                                                                    iTabStrip.addTab(OnlineDocumentsTab);
                                                                                }, 1500);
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
                                                                attachNewPenal1();
                                                                setTimeout(pageLoad, 1700);
                                                               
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
                                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                    else ServerResponse.setText("Invalid Service Name");
                                },
                            });
                            var element = document.getElementById("content1");
                            element.outerHTML = "";
                            delete element;
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                    if (result === 'Login Failed: invalid user id') {
                        loginResponse1.setText(ValidationMessages.ATA_002_INVALID_USER_ID);
                        loginResponse2.setText('');
                    } else if (result === 'Login Failed: invalid password') {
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
    this.length = 0; 
    this.push.apply(this, array); 
    
};