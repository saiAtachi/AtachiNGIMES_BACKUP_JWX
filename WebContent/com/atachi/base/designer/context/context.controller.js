sap.ui.controller("com.atachi.base.designer.context.context",
                {
                  handleExitShell: function(oEvent) {
                	var createJSONData = {};
          			console.log("sessionId-",sessionId);
          			createJSONData.EntityName = "LoginSessionDetails";
          			createJSONData.KeyData = {
          					SessionId : sessionId
          			};
          			$.ajax({
          				type        : "POST",
          				url         : "/AtachiNGIMES/xsds/login/LogoutService.xsjs",
          				contentType : "application/json",
          				data        : JSON.stringify(createJSONData),
          				dataType    : "json",

          				beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
          					console.log("Result==>",response);
          			        sap.ui.getCore().applyChanges();
          			        document.location.reload(true);			
          				},
          				error : function(response) {
          					console.log("Request Failed==>",response);
          					if (response.responseText.indexOf('<html>') == -1)
          						ServerResponse.setText(JSON.stringify(response.responseText));
          					else
          						ServerResponse.setText("Invalid Service Name");
          				},

          			});

                  },
                 
                  cancelContextAction: function(oEvent) {
                    operationsTab = new sap.ui.commons.Tab();
                    operationsTab.setTitle(new sap.ui.core.Title(
                                    {text: "SHOP FLOOR [ "
                                            + SHOPFLOOR_OPERATION_NAME
                                            + " ] [ "
                                            + CONFIGURATION_NAME
                                            + " ]" ,icon:"images/shopping.png" 
                                    }));
                    operationsPage = sap.ui.view({viewName: "com.atachi.base.shopfloor.shopfloor",
                              type: sap.ui.core.mvc.ViewType.JS});
                    operationsTab.addContent(operationsPage);

                    iTabStrip.addTab(operationsTab);
                    iTabStrip.removeTab(CONTEXT_TAB);
                  }
                });
