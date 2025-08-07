sap.ui.jsview("app.view.setContext", {

	getControllerName: function() {
		return "app.view.setContext";
	},

	createContent : function(oController) {
		
		
		var productionLineNameInput = null;
		var contextView = new sap.m.Page({
			title:"Set Context", /*["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",*/
			showNavButton: true,
			content: getControls(),
			footer: oFooter,
			navButtonTap: function()
			{
				 if(saveLaunchPad!="" ){
						app.to("launchPad");
					}
					else{
					app.to("screenSelection");
					}
			}
		}).addStyleClass("BackgroundStyle");
		
		function getControls()
		{

			var contextBox = new sap.m.VBox({
				items: [
				       
				        workflowNameText = new sap.m.Text({text: "Work Flow Name*"}).addStyleClass("label1"),
				        workflowNameInput = new sap.m.Select("workflowNameInput",{placeholder: "Work Flow Name", width:"250px"}),
				        workflowNameError = new sap.m.Text("workflowNameError").addStyleClass("textError"),
				        operationNameText = new sap.m.Text({text: "Operation Name*"}).addStyleClass("label1"),
				        operationNameInput = new sap.m.Select("operationNameInput",{placeholder: "Operation Name", width:"250px"}),
				        operationNameError = new sap.m.Text("operationNameError").addStyleClass("textError"),
				        factoryNameText = new sap.m.Text({text: "Factory Name*"}).addStyleClass("label1"),
				        factoryNameInput = new sap.m.Select("factoryNameInput",{placeholder: "Factory Name", width:"250px"}),
				        factoryNameError = new sap.m.Text("factoryNameError").addStyleClass("textError"),
				        productionLineNameText = new sap.m.Text({text: "Production Line Name*"}).addStyleClass("label1"),
				        productionLineNameInput = new sap.m.Select("productionLineNameInput",{placeholder: "Production Line Name", width:"250px"}),
				        productionLineNameError = new sap.m.Text("productionLineNameError").addStyleClass("textError"),
				        workCenterNameText = new sap.m.Text({text: "WorkCenter Name*"}).addStyleClass("label1"),
				        workCenterNameInput = new sap.m.Select("workCenterNameInput",{placeholder: "WorkCenter Name", width:"250px"}),
				        workCenterNameError = new sap.m.Text("workCenterNameError").addStyleClass("textError"),
				        equipmentNameText = new sap.m.Text({text: "Equipment Name*"}).addStyleClass("label1"),
				        equipmentNameInput = new sap.m.Select("equipmentNameInput",{placeholder: "Equipment Name", width:"250px"}),
				        equipmentNameError = new sap.m.Text("equipmentNameError").addStyleClass("textError"),


				        setContextButton = new sap.m.Button({text: "Set Context",
				        	press: createContextGotoApp,
				        	type: sap.m.ButtonType.Emphasized
				        }).addStyleClass("buttonStyle"),
				        cancelButton = new sap.m.Button({text: "Cancel",
				        	press: cancelContextAction,
				        	type: sap.m.ButtonType.Reject
				        }).addStyleClass("buttonStyle")

				        ],
				        justifyContent: sap.m.FlexJustifyContent.Start,
				        alignItems: sap.m.FlexAlignItems.Center
			});



			//ProductionLine Template
			productionLineTemplate = new sap.ui.core.ListItem({text: "{productionLineCombine>ProductionLineName}"});

		


			//Equipment Template

			equipmentTemplate = new sap.ui.core.ListItem(
					{text: "{equipmentCombine>AttributeValues}"});



			//Workflow Template
			workflowIdTemplate = new sap.ui.core.ListItem(
					{text: "{workflowunitRows>WorkflowName}"});

			var workFlowMapData = {};
			workFlowMapData.EntityName = "Workflow";
			workFlowMapData.Projection = {WorkflowName:true};
			workFlowMapData.schemaName = schemaPackName;
			workFlowMapData.cdsName = cdsName;
			workFlowModel  = new sap.ui.model.json.JSONModel();
			$.ajax({type : "POST",url :  "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
				contentType : "application/json",
				data : JSON.stringify(workFlowMapData),
				dataType : "json",
				success : function(data) 
				{
					workFlowModel.setData({workflowunitRows: data});
					sap.ui.getCore().setModel(workFlowModel,"workflowunitRows");
					workflowNameInput.bindItems("workflowunitRows>/workflowunitRows",workflowIdTemplate);
					 try
						{
						 workflowNameInput.fireChange(workflowNameInput.getSelectedItem().getText());
						 console.log("fire change1 ");
						}catch(e)
						{
							console.log("fire change ");
						}
				}
			}); 
			

			workflowNameInput.attachChange(function() {
				operationNameInput.removeAllItems();
				var  selectedWorkFlowName = workflowNameInput.getSelectedItem().getText();
				var OperationMapData = {};
				 OperationMapData.EntityName = "WorkflowStep";
             	 OperationMapData.Projection = {SourceName:true};
             	 OperationMapData.Condition = [{ColumnName : "WorkflowNameParam.WorkflowName",Value: selectedWorkFlowName}];
             	 OperationMapData.OrderBy = [ {ColumnName : "SourceName",Desc : false} ];
             	OperationMapData.schemaName = schemaPackName;
				OperationMapData.cdsName = cdsName;
             	$.ajax({type : "POST",url :  "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
						contentType : "application/json",
						data : JSON.stringify(OperationMapData),
						dataType : "json",
						success : function(data) 
						{
									console.log("data-==",data);
								   
								    for(var index =0 ; index< data.length;index++){
								    	 operationNameInput.addItem(new sap.ui.core.ListItem({text: data[index].SourceName}));
								    }
								   
					    }
					}); 
			
			});
			
			

			//Operation Template
			operationTemplate = new sap.ui.core.ListItem(
					{text: "{operationunitRows>OperationName}"});
			console.log("CONFIGURATION_NAME",CONFIGURATION_NAME);

			if (ACTIVE_CONFIGURATION_OBJ!=null && ACTIVE_CONFIGURATION_OBJ.EnforceCertification) {
				operationNameInput.removeAllItems();


				var OperationMapData = {};
				OperationMapData.EntityName = "ConfigurationValues";
				OperationMapData.Condition = [{ColumnName : "ConfigurationName",Value: CONFIGURATION_NAME},{ColumnName : "ConfigurationAttribute.AttributeName",Value: "Certification"},{ColumnName : "EntityName",Value: sessionUserId}];
				OperationMapData.schemaName = schemaPackName;
				OperationMapData.cdsName = cdsName;
				operationModel  = new sap.ui.model.json.JSONModel();
				$.ajax({type : "POST",url :  "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
					contentType : "application/json",
					data : JSON.stringify(OperationMapData),
					dataType : "json",
					success : function(data) 
					{

						var UserCertificatesList = [];
						console.log("Before=",data);
						var outerDataResults = data;
						console.log("After=" + data);
						if (outerDataResults != null) {
							for (var indexOuter = 0; indexOuter < outerDataResults.length; indexOuter++) {

								var UserCertificatesStr = outerDataResults[indexOuter].AttributeValues;
								UserCertificatesList = UserCertificatesStr.split(";");
							}
							console.log("UserCertificatesList=",UserCertificatesList);
							if (UserCertificatesList.length > 0) {
								var OperationMapData = {};
								OperationMapData.EntityName = "Operation";
								OperationMapData.schemaName = schemaPackName;
								OperationMapData.cdsName = cdsName;
								operationModel  = new sap.ui.model.json.JSONModel();
								$.ajax({type : "POST",url :  "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
									contentType : "application/json",
									data : JSON.stringify(OperationMapData),
									dataType : "json",
									success : function(dataSet) 
									{
										if (dataSet != null) {
											var flag = true;
											for (var index = 0; index < dataSet.length; index++) {
												var OperationMapData1 = {};
												OperationMapData1.EntityName = "ConfigurationValues";
												OperationMapData1.Condition = [{ColumnName : "ConfigurationName",Value: CONFIGURATION_NAME},{ColumnName : "EntityName",Value: dataSet[index].OperationName},{ColumnName : "ConfigurationAttribute.AttributeName",Value: "Certification"}];
												OperationMapData1.schemaName = schemaPackName;
												OperationMapData1.cdsName = cdsName;
												operationModel1  = new sap.ui.model.json.JSONModel();
												$.ajax({type : "POST",url :  "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
													contentType : "application/json",
													data : JSON.stringify(OperationMapData1),
													dataType : "json",
													success : function(innerData) 
													{
														var results = innerData;
														if(results != null) {
															for(var index1 = 0; index1 < results.length; index1++) 
															{

																var operationCertificatesStr = results[index1].AttributeValues;
																var opsName = results[index1].EntityName;
																if (operationCertificatesStr != "") {
																	var operationCertificatesList = operationCertificatesStr.split(";");
																	console.log( "Operation CertificatesList=",operationCertificatesList);
																	flag = false;
																	for (var indexInner = 0; indexInner < operationCertificatesList.length; indexInner++) {
																		if (operationCertificatesList[indexInner] != "") {
																			if (UserCertificatesList
																					.indexOf(operationCertificatesList[indexInner]) != -1) {
																				flag = true;
																				continue;
																			} else 
																			{
																				flag = false;
																				break;
																			}
																		}

																	}
																	console.log("Before adding operation flag val=",flag);
																	if (flag) {
																		operationNameInput.addItem(new sap.ui.core.ListItem({text: opsName}));
																	}
																} else {
																	console.log("Before adding operation flag val=",flag);
																	operationNameInput.addItem(new sap.ui.core.ListItem({text: opsName}));
																}

															}

														}

													}
												});
											}

										}

									}
								}); 
							}
						}


					}
				}); 
			} else {

				var OperationMapData = {};
				OperationMapData.EntityName = "Operation";
				OperationMapData.Projection = {OperationName:true};
				OperationMapData.schemaName = schemaPackName;
				OperationMapData.cdsName = cdsName;
				operationModel  = new sap.ui.model.json.JSONModel();
				$.ajax({type : "POST",url :  "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
					contentType : "application/json",
					data : JSON.stringify(OperationMapData),
					dataType : "json",
					success : function(data) 
					{
						operationModel.setData({operationunitRows: data});
						sap.ui.getCore().setModel(operationModel,"operationunitRows");
						operationNameInput.bindItems("operationunitRows>/operationunitRows",operationTemplate);

					}
				}); 


			}

			//Factory Template
			factoryTemplate = new sap.ui.core.ListItem(
					{text: "{factoryunitRows>FactoryName}"});

			var FactoryMapData = {};
			FactoryMapData.EntityName = "Factory";
			FactoryMapData.Projection = {FactoryName:true};
			FactoryMapData.schemaName = schemaPackName;
			FactoryMapData.cdsName = cdsName;
			factoryComboModel  = new sap.ui.model.json.JSONModel();
			$.ajax({type : "POST",url :  "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
				contentType : "application/json",
				data : JSON.stringify(FactoryMapData),
				dataType : "json",
				success : function(data) 
				{
					if (data != "") 
					{

						factoryComboModel.setData({factoryunitRows: data});
						sap.ui.getCore().setModel(factoryComboModel,"factoryunitRows");
						factoryNameInput.bindItems("factoryunitRows>/factoryunitRows",factoryTemplate);

						if(data!==null && data.length>0)
						{
							console.log("DEBUG: Selected factory value="+data[0].FactoryName);
							factoryNameInput.setValue(data[0].FactoryName);
							factoryNameInput.fireChange();
						}
					}
				}
			}); 

			factoryNameInput.attachChange(function() {
				 productionLineNameInput.removeAllItems();
				 workCenterNameInput.removeAllItems();
				 equipmentNameInput.removeAllItems();
				var  selectedFactoryName = factoryNameInput.getSelectedItem().getText();
				var oAttributeMapData = {};
				oAttributeMapData.EntityName = "ConfigurationValues";
				oAttributeMapData.Condition =  [{ColumnName : "EntityName",Value: selectedFactoryName}];
				oAttributeMapData.schemaName = schemaPackName;
				oAttributeMapData.cdsName = cdsName;
				$.ajax({type : "POST",url :  "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
					contentType : "application/json",
					data : JSON.stringify(oAttributeMapData),
					dataType : "json",
					success : function(data) 
					{
						if (data != "") 
						{
							var UserCertificatesStr=null;
							for(var index=0;index<data.length;index++)
							{                 
								UserCertificatesStr = data[index].AttributeValues.split(";");
								for(var index1=0;index1<UserCertificatesStr.length;index1++)
								{                                                
									if(UserCertificatesStr[index1]!=""){
										productionLineNameInput.removeAllItems();
										productionLineNameInput.addItem(new sap.ui.core.ListItem({text: UserCertificatesStr[index1]}));
										
									}
								}

							}
							if(UserCertificatesStr!==null && UserCertificatesStr.length>0)
							{
								console.log("DEBUG: Selected Factory ="+UserCertificatesStr[0]);
							
								productionLineNameInput.addItem(new sap.ui.core.ListItem({text: UserCertificatesStr[0]}));
								console.log("DEBUG: productionLineNameInput="+productionLineNameInput.getSelectedItem().getText());
								productionLineNameInput.fireChange(UserCertificatesStr[0]);
							}

						}
					}
				}); 
			});
			productionLineNameInput.attachChange(function() {                      
				workCenterNameInput.removeAllItems();
				equipmentNameInput.removeAllItems();
				
							
				var  selectedproductionLineName = productionLineNameInput.getSelectedItem().getText();
				console.log('productionLineName',selectedproductionLineName);
				var oAttributeMapData = {};
				oAttributeMapData.EntityName = "ConfigurationValues";
				oAttributeMapData.Condition =  [{ColumnName : "EntityName",Value: selectedproductionLineName}];
				oAttributeMapData.schemaName = schemaPackName;
				oAttributeMapData.cdsName = cdsName;
				$.ajax({type : "POST",url :  "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
					contentType : "application/json",
					data : JSON.stringify(oAttributeMapData),
					dataType : "json",
					success : function(data) 
					{
						if (data != "") 
						{
							var UserCertificatesStr=null;
							for(var index=0;index<data.length;index++)
							{                 
								UserCertificatesStr = data[index].AttributeValues.split(";");
								for(var index1=0;index1<UserCertificatesStr.length;index1++)
								{                                                
									if(UserCertificatesStr[index1]!=""){
										workCenterNameInput.removeAllItems();
										workCenterNameInput.addItem(new sap.ui.core.ListItem({text: UserCertificatesStr[index1]}));
								}}
							}
							if(UserCertificatesStr!==null && UserCertificatesStr.length>0)
							{
								console.log("DEBUG: Selected workCenter value="+UserCertificatesStr[0]);
							
						
								workCenterNameInput.addItem(new sap.ui.core.ListItem({text: UserCertificatesStr[0]}));
								console.log("workCenterNameInput"+UserCertificatesStr[0]);
								workCenterNameInput.fireChange(UserCertificatesStr[0]);
							}

						}
					}
				});

			});
			//WorkCenter Template
			workCenterTemplate = new sap.ui.core.ListItem(
					{text: "{workCenterCombine>AttributeValues}"});


			workCenterNameInput.attachChange(function() {
				equipmentNameInput.removeAllItems();

				var  selectedworkCenterName = workCenterNameInput.getSelectedItem().getText();
				var oAttributeMapData = {};
				oAttributeMapData.EntityName = "ConfigurationValues";
				oAttributeMapData.Condition =  [{ColumnName : "EntityName",Value: selectedworkCenterName}];
				oAttributeMapData.schemaName = schemaPackName;
				oAttributeMapData.cdsName = cdsName;
				$.ajax({type : "POST",url :  "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
					contentType : "application/json",
					data : JSON.stringify(oAttributeMapData),
					dataType : "json",
					success : function(data) 
					{
						if (data != "") 
						{
							for(var index=0;index<data.length;index++)
							{                 
								var UserCertificatesStr = data[index].AttributeValues.split(";");
								for(var index1=0;index1<UserCertificatesStr.length;index1++)
								{                                                
									if(UserCertificatesStr[index1]!="")
										equipmentNameInput.addItem(new sap.ui.core.ListItem({text: UserCertificatesStr[index1]}));
								}
							}

						}
					}

				});


			});

			return contextBox;
		}
		function checkValues(){
			
           try{
        	   if(productionLineNameInput.getSelectedItem().getText() == ''){
   				
   			}
           }catch(exception)
           {
        	   sap.m.MessageToast.show('Select Factory Name from List Items.');  
        	   return false;
           }
           try{
        	   if(workCenterNameInput.getSelectedItem().getText() == ''){
   				
   			}
           }catch(exception)
           {
        	   sap.m.MessageToast.show('Select ProductionLine Name from List Items.'); 
        	   return false;
           }
           try{
        	   if(equipmentNameInput.getSelectedItem().getText() == ''){
   				
   			}
           }catch(exception)
           {
        	   sap.m.MessageToast.show('Select WorkCenter Name from List Items.'); 
        	   return false;
           }
           return true;
          
		}
		
		function createContextGotoApp() {

		var productionLineNameInput = sap.ui.getCore().byId(
				"productionLineNameInput");
		var factoryNameInput = sap.ui.getCore().byId("factoryNameInput");
		var equipmentNameInput = sap.ui.getCore().byId(
		"equipmentNameInput");
		var operationNameInput = sap.ui.getCore().byId(
		"operationNameInput");

		var workflowNameInput = sap.ui.getCore()
		.byId("workflowNameInput"); 

		var workCenterNameInput = sap.ui.getCore()
		.byId("workCenterNameInput");
		var operationNameError = sap.ui.getCore().byId("operationNameError"); 
		var workflowNameError = sap.ui.getCore().byId("workflowNameError"); 
		var factoryNameError = sap.ui.getCore().byId("factoryNameError"); 
		var productionLineNameError = sap.ui.getCore().byId("productionLineNameError"); 
		var workCenterNameError = sap.ui.getCore().byId("workCenterNameError"); 
		var equipmentNameError = sap.ui.getCore().byId("equipmentNameError"); 
		
		if(checkValues()){
		configNameGlobal = "";          
		SHOPFLOOR_OPERATION_NAME=operationNameInput.getSelectedItem().getText();

		var oAttributeMapData = {};
		oAttributeMapData.EntityName = "ConfigurationValues";
		oAttributeMapData.Condition =  [{ColumnName : "EntityName",Value: SHOPFLOOR_OPERATION_NAME},{ColumnName : "ConfigurationName",Value: CONFIGURATION_NAME}];
		oAttributeMapData.schemaName = schemaPackName;
		oAttributeMapData.cdsName = cdsName;
		$.ajax({type : "POST",url :  "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			contentType : "application/json",
			data : JSON.stringify(oAttributeMapData),
			dataType : "json",
			success : function(data) 
			{
				var returnValue = data;
				console.log("getConfigurationNameByEntityName="+ returnValue);
				if (returnValue != null && returnValue.length > 0) {
					configNameGlobal = returnValue[returnValue.length - 1].ConfigurationName;
					var contextData = {};
					contextData.EmployeeName 		=	sessionUserId;
					contextData.ProductionLineName= 	productionLineNameInput.getSelectedItem().getText();
					contextData.FactoryName 		=	factoryNameInput.getSelectedItem().getText();
					contextData.EquipmentName		=	equipmentNameInput.getSelectedItem().getText();
					contextData.OperationName    	= 	operationNameInput.getSelectedItem().getText();
					contextData.ComputerName 		= 	"BISLA";
					contextData.IPAddress    		= 	"192.19.8.1";
					contextData.ContextStartTime	= 	new Date();
					contextData.ContextEndTime 	    =   new Date();
					contextData.WorkFlowName 		=   workflowNameInput.getSelectedItem().getText();
					contextData.WorkCenterName	    =   workCenterNameInput.getSelectedItem().getText();
					
					var createJSONData={};
					createJSONData.JSONEntityData =   contextData;
					createJSONData.schemaName = schemaPackName;
					createJSONData.cdsName = cdsName;
					$.ajax({
						type : "POST",
						url :  "/"+schemaPackName+"/xsds/designer/CreateContext.xsjs",
						contentType : "application/json",
						data : JSON.stringify(createJSONData),
						dataType : "json",
						success : function(response) {
							console.log("Result==>",response);
							console.log("Context Created",JSON.stringify(response));
							alert('Context Created successfully.');
							var getEmployeeData = {};
							getEmployeeData.EntityName = "Context";
							getEmployeeData.Condition =  [{ColumnName : "EmployeeName",Value: sessionUserId}];
							getEmployeeData.schemaName = schemaPackName;
							getEmployeeData.cdsName = cdsName;
							$.ajax({type : "POST",url :  "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
								contentType : "application/json",
								data : JSON.stringify(getEmployeeData),
								dataType : "json",
								success : function(employeeresult) 
								{
									var resultJSON = employeeresult;
									if (resultJSON != null|| resultJSON.length > 0) {
										CONTEXT_OBJECT = resultJSON[0];

										app.to('screenSelection');                                        

									} else {
										console.log("Unable to get context object using session user name");
									}
								}
							,error : function(response) {
								console.log("Request Failed==>",response);
								if (response.responseText.indexOf('<html>') == -1)
									console.log(JSON.stringify(response.responseText));
								else
									console.log("Invalid Employee Id");
							},
							});

						},
						error : function(response) {
							console.log("Request Failed==>",response);
							if (response.responseText.indexOf('<html>') == -1)
								console.log(JSON.stringify(response.responseText));
							else
								console.log("Invalid Service Name");
						},

					});



				} else {
					console.log(SHOPFLOOR_OPERATION_NAME
							+ ' Operation is not available with active configuration '
							+ CONFIGURATION_NAME);
				}
			}
		,
		error : function(response) {
			console.log("Request Failed==>",response);
			if (response.responseText.indexOf('<html>') == -1)
				console.log(JSON.stringify(response.responseText));
			else
				console.log("Invalid Service Name");
		}
		});

		}
		
	
		}
		
		
		
		function cancelContextAction(){
			var user = sap.ui.getCore().byId("loginUser");
			var password = sap.ui.getCore().byId("loginPassword");
			var response = sap.ui.getCore().byId("responseText");
			app.to("screenSelection");
			user.setValue('');
			password.setValue('');
			response.setText('');
		}
		



		return contextView;


	}
});