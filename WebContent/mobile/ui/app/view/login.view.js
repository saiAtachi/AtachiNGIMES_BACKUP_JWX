SHOPFLOOR_OPERATION_NAME = "";
WORKFLOW_NAME = "";
CONTEXT_TAB = null;
CONTEXT_OBJECT = null;
CONFIGURATION_NAME = null;
ACTIVE_CONFIGURATION_OBJ = null;
RIVER_EXPLORER = "";
configNameGlobal = null;
//This variable used in Attribute Set
ENTITY_BASED_KEY=null;
sessionUserId = null;
sessionId = null;
sessionPassword = null;
IS_WOAPPROVER=false;
IS_WOCREATOR=false;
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
sap.ui.jsview("app.view.login", {

	getControllerName: function() {
		return "app.view.login";
	},

	createContent : function(oController) {
		
		oFooter = new sap.m.Bar({
            enableFlexBox : true,               
            //contentLeft : new sap.m.Text("Holla",{text:""}),
            contentMiddle : new sap.m.Text("Footer",{text:"Copyright 2015. Atachi Systems"}).addStyleClass("centerAlign"),
            //contentRight : new sap.m.Text("Holla3",{text:""})

       });
		
		// create login
		console.log('Inside login view');
		loginPage = new sap.m.Page("Login", {title: "NGIMES",
			content: getControls(),
			footer: oFooter
			

		}).addStyleClass("BackgroundStyleLogin");
		
		//oBundle.getText("DETAILS"),


		function getControls() {
			var vbox = new sap.m.VBox({
				items: [
				        mesImg = new sap.m.Image({
				        			src:"app/img/logo2.png"
				        		}).addStyleClass("paddingAll"),
				        loginUserText = new sap.m.Text({text: "User Name"}).addStyleClass("label4"),
				        loginUserInput = new sap.m.Input("loginUser",{placeholder: "Enter User Name...", width:"250px"}),
				        loginUserPasswordText = new sap.m.Text({text: "Password"}).addStyleClass("label4"),
				        loginUserPasswordInput = new sap.m.Input("loginPassword",{placeholder: "Enter Password...",type: "Password", width:"250px"}),
				        /*loginButtonTest = new sap.m.Button({text: 'LoginTest',type:sap.m.ButtonType.Emphasized, press: function() {
				        	scan();                  
				        }}),*/
				        loginButton = new sap.m.Button({text: 'Login',type:sap.m.ButtonType.Accept, press: function() {
				        	authenticate();                  
				        }}).addStyleClass("buttonStyle"),
				        loginResponse = new sap.m.Text("responseText").addStyleClass("textError"),
				        BusyIndicator = new sap.m.BusyIndicator()
				        
				        ],
				        justifyContent: sap.m.FlexJustifyContent.Start,
				        alignItems: sap.m.FlexAlignItems.Center
				        
			});
			BusyIndicator.setVisible(false);
			loginButton.focus();
			return vbox;
			
		}
		// This function is used to create and initialize the login
		// components.
		
		loginUserPasswordInput.attachChange(function() {
			loginButton.focus();
		});
		/*loginUserPasswordInput.onChange(function() {
			loginButton.focus();
		});
		loginUserPasswordInput.fireChangeEvent(function() {
			loginButton.focus();
		});
		loginUserPasswordInput.fireChange(function() {
			loginButton.focus();
		});
		loginUserPasswordInput.attachEvent(function() {
			loginButton.focus();
		});*/
		loginUserPasswordInput.addEventDelegate({
			 onAfterRendering: function(){

				 loginButton.focus();

				  }

			     });
		return loginPage;
		

	/*	function scan()
		{
			//jQuery.sap.require("sap.ndc.BarcodeScanner");
			sap.ndc.BarcodeScanner.scan(
					   function (mResult) {
					      alert("We got a bar code\n" + 
					            "Result: " + mResult.text + "\n" +
					            "Format: " + mResult.format + "\n" +
					            "Cancelled: " + mResult.cancelled);
					   },
					   function (Error) {
					      alert("Scanning failed: " + Error);
					   },
					   function (mParams) {
					      alert("Value entered: " + mParams.newValue);
					   }
					);
		}*/
	
		// This function used to authenticate using userid and
		// password from user
		// and
		// navigate to application user home page.
		function authenticate() {
			app = sap.ui.getCore().byId("NGIMES"); 
			var loginData = {};
			//var sessionData = {};
			var userid = loginUserInput.getValue();
			var password = loginUserPasswordInput.getValue();
			loginData.UserId = userid;
			loginData.Password = password;

			loginResponse.setText("");
			loginResponse.setText("");
			if (userid == '') {
				loginResponse.setText('Username is Empty');

			} else {
				if (password == '') {
					loginResponse.setText('Password is Empty');
				} else {
					loginData.UserId = userid;
					loginData.Password = password;
					loginData.schemaName = schemaPackName;
					loginData.cdsName = cdsName;

					$.ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/login/loginService.xsjs",

						contentType : "application/json",
						data : JSON
						.stringify(loginData),
						dataType : "json",

						success : function(response) {
							BusyIndicator.setVisible(true);
							console.log("Result==>",
									response);

							processResponse(response,
									loginData);

						},
						error : function(response) {
							BusyIndicator.setVisible(false);
							console.log(
									"Request Failed==>",
									response);
							if (response.responseText
									.indexOf('<html>') == -1)
								loginResponse.setText(JSON
										.stringify(response.responseText));
							else
								loginResponse.setText("Invalid Service Name");
						},

					});

				}

			}
		}
		function processResponse(result, loginData) {
			//Getting active config
			
			if (typeof result === "undefined") {
				BusyIndicator.setVisible(false);
				loginResponse.setText("Something went wrong...Check with Administrator");
				console.log("Something went wrong...Check with Administrator");
			} else {

				var resultArray = result.split(";");

				if (resultArray[0] === "Login Success") {
				console.log("Login success and redirecting to appuser view");
					sessionUserId = loginData.UserId;
					sessionPassword = loginData.Password;
					sessionId = resultArray[0];
					IS_WOAPPROVER=true;
					IS_WOCREATOR=true;

					var viewData = {};
					viewData.EntityName = "Configuration";
					viewData.Condition =[{ColumnName : "ConfigurationStatus",Value : "TRUE"}];
		            viewData.schemaName = schemaPackName;
		            viewData.cdsName = cdsName;

					$.ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

						contentType : "application/json",
						data : JSON.stringify(viewData),
						dataType : "json",

						success : function(data) {
							console.log("Active Configutation is " + data);
							if (data != null && data.length>0) {
								ACTIVE_CONFIGURATION_OBJ = data[0];

								CONFIGURATION_NAME = ACTIVE_CONFIGURATION_OBJ.ConfigurationName;
								console.log("Active Configutation Name is "
										+ CONFIGURATION_NAME);
							} else {
								console.log("Configutation Name is not set and value is "
										+ CONFIGURATION_NAME);
								BusyIndicator.setVisible(false);
							}

							var contextData = {};
							contextData.EntityName = "Context";
							contextData.Condition = [{ColumnName : "EmployeeName",Value : sessionUserId}];
							contextData.OrderBy = [{ColumnName : "ContextId",Desc : true}];
							contextData.schemaName = schemaPackName;
							contextData.cdsName = cdsName;

							$.ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

								contentType : "application/json",
								data : JSON.stringify(contextData),
								dataType : "json",

								success : function(resultJSON) {

									console.log('getContextByEmployeeName=',
											resultJSON);

								    	
										var setContext = sap.ui.view({id:"setContext", viewName:"app.view.setContext", type:sap.ui.core.mvc.ViewType.JS});
										var screens = sap.ui.view({id:"screenSelection", viewName:"app.view.screenSelection", type:sap.ui.core.mvc.ViewType.JS});
										capApp.addPage(setContext).addPage(screens);
									




										if (resultJSON == "") {
											app.to("setContext");

										}
										else{
											
											CONTEXT_OBJECT = resultJSON[0];
											SHOPFLOOR_OPERATION_NAME = CONTEXT_OBJECT.OperationName;

											WORKFLOW_NAME = CONTEXT_OBJECT.WorkFlowName;
											configNameGlobal = CONFIGURATION_NAME;
											app.to("screenSelection");
										}
										BusyIndicator.setVisible(false);
									 /*else {


										if (resultJSON == null
												|| resultJSON.length == 0) {
											app.to('setContext');

										}
										else{
											CONTEXT_OBJECT = resultJSON[0];
											SHOPFLOOR_OPERATION_NAME = CONTEXT_OBJECT.OperationName;

											WORKFLOW_NAME = CONTEXT_OBJECT.WorkFlowName;
											configNameGlobal = CONFIGURATION_NAME;
										}
									}*/

								},
								error : function(response) {
								BusyIndicator.setVisible(false);
									console.log("Request Failed==>",response);
									if (response.responseText.indexOf('<html>') == -1)
										console.log(JSON.stringify(response.responseText));
									else
										console.log("Invalid Service Name");
								},

							});


						},
						error : function(response) {
							BusyIndicator.setVisible(false);
							console.log("Request Failed==>",
									response);
							if (response.responseText
									.indexOf('<html>') == -1)
								console.log(JSON.stringify(response.responseText));
							else
								console.log("Invalid Service Name");
						},

					});


				} else {
				BusyIndicator.setVisible(false);
					if (result === 'Login Failed: invalid user id') {
						loginResponse.setText('Invalid Username.');

					} else {
						loginResponse.setText('Invalid Password');

					}
					console.log(result);
				}

			}
		}


	}/*,icon: "app/img/logo3.png",
	content : new sap.m.Text({text:"NGIMES"}),*/
     
});