sap.ui.jsview(
				"app.view.equipmentHistory",
				{
					getControllerName : function() {
						return "app.view.equipmentHistory";
					},
					createContent : function(oController) {
					
						var EquipmentHistoryPage = new sap.m.Page({
							  showNavButton:true,
							  title:"Equipment History ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
							  footer : oFooter,navButtonTap: function(){
								  if(saveLaunchPad!="" ){
										app.to("launchPad");
									}
									else{
									app.to("screenSelection");
									}
								  
							  },
					          content: getControls()
					          }).addStyleClass("BackgroundStyle");
          	return EquipmentHistoryPage;
          	
          	function getControls() {
          		    getContent =[];
          		    var vbox = new sap.m.FlexBox("equipmentHistory", {
          			items : [ LotHistUnitLabel = new sap.m.Text({
          				text : "Equipment Name:"				
          			}).addStyleClass("label1"), 
          			equipmentName = new sap.m.SearchField({
          				placeholder : "Enter Equipment Name",
          				width:'250px'
          			}), 
          			
          			historyType = new sap.m.Select({
          				placeholder: 'Select LotHistory',
          				width:'250px'
          			}), selectLotHist = new sap.m.Button({
          				text : 'GO',
          				type : sap.m.ButtonType.Accept,
          				press : searchDetails
          			}).addStyleClass("buttonStyle"),
          			  new sap.m.Panel({/*

                         content: [
          			equipmentDataTable = new sap.m.Table({
			      				    growing : true,  width : "1300px",
			      				    growingThreshold: 5,
			      				    inset : false,
			      				    mode: "SingleSelectLeft",
			      				    showUnread : true,
			      				    growingScrollToLoad : false})
			      				  ], width: screen.width+"px"*/}), 
			      				  /*  new sap.m.ScrollContainer({
	      				 				  
		                            	 width : screen.width+"px",
		                                 horizontal : true,
		                                 vertical : true,
		                                 		                            	 
	      				 					  
	      				 					}).addContent(equipmentDataTable),*/
          			],
          			direction : "Column",
          			justifyContent : sap.m.FlexJustifyContent.SpaceAround,
          			alignItems : sap.m.FlexAlignItems.Center,
          			fitContainer : true
          		});
          		
          		historyType.addItem(new sap.ui.core.ListItem({text : "Equipment History"}));
          		historyType.addItem(new sap.ui.core.ListItem({text : "DCS"}));
          		historyType.addItem(new sap.ui.core.ListItem({text : "CheckList"}));
					
          	       		  
          		
          		 function searchDetails(){
          			var equipName = equipmentName.getValue();
          			if(equipName != ''){
          				var ativity = historyType.getSelectedItem().getText(); 
              			
              			if(ativity == "Equipment History"){
              				equipHistory();
              			}else if(ativity == "DCS"){
              			
              			dcs();
              			 
              		 }else
              			 {
              			checklist();
              			 }
          			}else{
          				sap.m.MessageToast.show("Enter Equipment Name.");
          			}
          			
          			 
          		 }
          		 
          		var equipmentDataTable =new sap.m.Table("equipmentDataTable", {
     				 growing : true,
     				 mode : "SingleSelectLeft", 
     				 width : "1300px",
     				 growingThreshold : 4,
     				 growingScrollToLoad : false
     							 
     			 });
          		 function equipHistory(){
          			 
          	equipmentDataTable.removeAllColumns();
          			
           	selectedEquipmentName = equipmentName.getValue();

 			var equipmentModel = new sap.ui.model.json.JSONModel();
 			var viewData = {};
 			viewData.EntityName = "EquipmentMaintenanceLog";
 			viewData.Condition = [ {
 				ColumnName : "EquipmentObj",
 				Value : selectedEquipmentName
 			} ];
 		
 			viewData.Projection = {EquipmentLogId:true,EquipmentActivity:true,EquipmentObj:true,ReasonCodeObj:true,Status:true,MaintenanceStartTime:true,MaintenanceEndTime:true,Duration:true,Calibrated:true,Comments:true,ApplicationUserObj:true};
 			
 	  		$.ajax({
 						type : "POST",
 						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

 						contentType : "application/json",
 						data : JSON
 								.stringify(viewData),
 						dataType : "json",

 						success : function(data) {
 							if(data.length>0){
 							var vbox = new sap.m.VBox({
								items : [
				                             scroll = new sap.m.ScrollContainer({
			      				 				  
				                            	width : screen.width+"px",
				                                 horizontal : true,
				                                 vertical : true,
			      				 				}),
	      				 					scroll.addContent(equipmentDataTable),
								         ],
						         justifyContent : sap.m.FlexJustifyContent.Start,
						         alignItems : sap.m.FlexAlignItems.Center
							});
 							
 							var equipmentHistoryModel = new sap.ui.model.json.JSONModel();

 							equipmentHistoryModel.setData(data);
					        var columnList = new sap.m.ColumnListItem();
							sap.ui.getCore().setModel(equipmentHistoryModel, "equipmentModel");
							equipmentDataTable.bindItems({path: "equipmentModel>/",template: columnList});
				                
 							
 							var colsArray = [ {
								pathName : "equipmentModel>EquipmentLogId",
								displayText : "EquipmentLogId"
							}, {
								pathName : "equipmentModel>EquipmentActivity",
								displayText : "Equipment Activity"
							}, {
								pathName : "equipmentModel>EquipmentObj",
								displayText : "Equipment Name"
							},{
								pathName : "equipmentModel>ReasonCodeObj",
								displayText : "ReasonCode"
							}, {
								pathName : "equipmentModel>Status",
								displayText : "Status"
							}, {
								pathName : "equipmentModel>Calibrated",
								displayText : "Calibration"
							}, {
								pathName : "equipmentModel>MaintenanceStartTime",
								displayText : "MaintenanceStartTime"
							}, {
								pathName : "equipmentModel>MaintenanceEndTime",
								displayText : "MaintenanceEndTime"
							}, {
								pathName : "equipmentModel>Duration",
								displayText : "Duration"
							}, {
								pathName : "equipmentModel>Comments",
								displayText : "Comments"
							}, {
								pathName : "equipmentModel>ApplicationUserObj",
								displayText : "ApplicationUser"
							}

							];
 							
 							for (var i = 0; i < colsArray.length; i++) {
 								equipmentDataTable.addColumn(new sap.m.Column({
									header : new sap.m.Label({
										text : colsArray[i].displayText
									})
								}));

								columnList.addCell(new sap.m.Text({
									text : {
										path : colsArray[i].pathName
									}
								}));
								console.log('row :'+colsArray[i].pathName);
							}
							
							screenAction.addItem(vbox);
							screenAction.addItem(cancelScreen);
							
 						}else
 							sap.m.MessageToast.show("Invalid Equipment.");
 						}
 							
 						});
 	  		
           		 
          		 }
          		 
          		var cancelScreen = new sap.m.Button({text:"Cancel",press:cancelView,type: sap.m.ButtonType.Reject}).addStyleClass("buttonStyle");
          		var screenAction = sap.ui.getCore().byId("equipmentHistory");	
          		function cancelView(){
          			screenAction.removeAllItems();
          			screenAction.addItem(LotHistUnitLabel);
          			screenAction.addItem(equipmentName);
          			screenAction.addItem(historyType);
          			screenAction.addItem(selectLotHist);
          			
          			
          		}
          		 function dcs(){

          			 
          			// equipmentDataTable.removeAllColumns(); 
          			 
          			var viewData = {};
					viewData.EntityName = "ConfigurationValues";
					viewData.Condition = [ {
						ColumnName : "ConfigurationAttribute.AttributeName",
						Value : "DataCollectionSet"
					}, {
						ColumnName : "ConfigurationAttribute.EntityType",
						Value : "Equipment"
					} ];
					
					
					viewData.Projection = {
						AttributeValues : true
					};
					$
							.ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

								contentType : "application/json",
								data : JSON
										.stringify(viewData),
								dataType : "json",

								success : function(data) {
									console.log("Dcs Data",data);
								/*	var vbox = new sap.m.VBox({
										items : [
						                             scroll = new sap.m.ScrollContainer({
					      				 				  
						                            	width : screen.width+"px",
						                                 horizontal : true,
						                                 vertical : true,
					      				 				}),
			      				 					scroll.addContent(equipmentDataTable),
										         ],
								         justifyContent : sap.m.FlexJustifyContent.Start,
								         alignItems : sap.m.FlexAlignItems.Center
									});*/
									DataCollectionListArray = [];

									var results = data;
									console.log("results length",results.length);

									if (results != null && results.length > 0) {

										for (var index = 0; index < results.length; index++) {

											var configDCSString = results[index].AttributeValues;
											if (configDCSString != null
													&& configDCSString != "") {
												var configDCSStringArray = configDCSString
														.split(";");

												for (var indexDCS = 0; indexDCS < (configDCSStringArray.length - 1); indexDCS++) {

													if (configDCSStringArray[indexDCS] != ""
															&& DataCollectionListArray
																	.indexOf(configDCSStringArray[indexDCS]) == -1)
														DataCollectionListArray[DataCollectionListArray.length] = configDCSStringArray[indexDCS];
												
												}
											}

										}
									

										for (var dcIndex = 0; dcIndex < DataCollectionListArray.length; dcIndex++) {

										
											loadDCSData(DataCollectionListArray[dcIndex]);
										
										}
									
									}}
									});
					
					
          			 
          		 
          		 }
          		    
          	
		   function loadDCSData(dcsName) {
				
			   var DCSText = new sap.m.Text().addStyleClass("label2");
				DCSText.setText(dcsName);
				console.log("check print dcs table ",dcsName);
		
				var viewData = {};
				viewData.EntityName = "DataCollectionSetAttribute";
				viewData.Condition = [ {
					ColumnName : "DcsName",
					Value : dcsName
				} ];
				viewData.Projection = {
					DcsName:true,
					AttributeName : true,
					AttributeType : true,
					Length : true,
					Precision : true,
					LowerLimit : true,
					UpperLimit : true,
					DefaultValue : true
				};
				$
						.ajax({
							type : "POST",
							url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
		
							contentType : "application/json",
							data : JSON.stringify(viewData),
							dataType : "json",
		
							success : function(data) {
							
								dcscolumn=data;
								console.log("DCS DATA-", dcscolumn);
								console.log("DCSTABLE DATA-", data);
								
		
								var dcsModel = new sap.ui.model.json.JSONModel();
								var dcsCols = data;
							if (data != null && data.length > 0) {
		
									var firstColumn = [ {
										"AttributeName" : "SerialNumber",
										"ModifiedAttributeName" : "SerialNumber"
		
									}];
									for (var index = 0; dcsCols.length > index; index++) {
										var currentRow = dcsCols[index];
										console.log("chk----->",currentRow);
										if (currentRow.AttributeName != null
												&& currentRow.LowerLimit != null
												&& currentRow.UpperLimit != null) {
											dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
													+ "["
													+ currentRow.LowerLimit
													+ " - "
													+ currentRow.UpperLimit
													+ ","
													+ "Def:"
													+ currentRow.DefaultValue
													+ "]";
											firstColumn
													.push(dcsCols[index]);
										} else if (currentRow.AttributeName != null) {
											dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
													+ "["
													+ "Def:"
													+ currentRow.DefaultValue
													+ "]";
											firstColumn
													.push(dcsCols[index]);
										}
		
										if (currentRow.AttributeType != null
												&& currentRow.AttributeType == "LocalDate")
		
										{
											dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
													+ "["
													+ "Def:"
													+ currentRow.DefaultValue
													+ "]";
											firstColumn
													.push(dcsCols[index]);
		
										}
										
										
									}
								
		
									var operationColumn = {
										"AttributeName" : "OperationName",
										"ModifiedAttributeName" : "OperationName"
		
									};
									
									firstColumn.push(operationColumn);
									var equipmentColumn = {
											"AttributeName" : "EquipmentName",
											"ModifiedAttributeName" : "EquipmentName"
		
										};
										
										firstColumn.push(equipmentColumn);
									var currentimeColumn = {
											"AttributeName" : "DataCollectedTime",
											"ModifiedAttributeName" : "DataCollectedTime"
		
										};
									firstColumn.push(currentimeColumn);
									dcsCols = firstColumn;
		
									console.log("dcsCols", dcsCols);
								
									var table = new sap.m.Table({
										 growing : true,
										 mode : "SingleSelectLeft", 
										 width : "1400px",
										 growingThreshold : 4,
										 growingScrollToLoad : false
										 
									 });
									
									
									var viewData = {};
									viewData.EntityName = dcsName;
									viewData.Projection = { };
									viewData.Cmd = "GETEQPHISTORY";
								
									viewData.EquipmentName = equipmentName.getValue();
		
									$
											.ajax({
												type : "POST",
												url : "/AtachiNGIMES/xsds/designer/AddOrRemoveDCSDataService.xsjs",
		
												contentType : "application/json",
												data : JSON
														.stringify(viewData),
												dataType : "json",
		
												success : function(data) {
													console.log("dcsVals"
															+ JSON.stringify(data)
															+ data.length);
													var vbox = new sap.m.VBox({
														items : [
										                             scroll = new sap.m.ScrollContainer({
									      				 				  
										                            	width : screen.width+"px",
										                                 horizontal : true,
										                                 vertical : true,
									      				 				}),
							      				 					scroll.addContent(table),
														         ],
												         justifyContent : sap.m.FlexJustifyContent.Start,
												         alignItems : sap.m.FlexAlignItems.Center
													});

													
													for (var i = 0; i < data.length; i++) {

														for (key in data[i]) {
															var textValue = data[i][key];

															if (typeof textValue !== "object"
																	&& typeof textValue === "string"
																	&& textValue
																			.indexOf("/Date(") > -1) {

																var startIndex = textValue
																		.indexOf("(");
																var endIndex = textValue
																		.indexOf(")");
																var tempValue = textValue
																		.substring(
																				startIndex + 1,
																				endIndex);
																var tempDate = new Date(
																		parseInt(tempValue));

																data[i][key] = tempDate
																		.toDateString();
															}
														}
													}

													dcsModel.setData({
														//dcsCols : dcsCols,
														dcsRows : data
													});
													//dcsModel.setData(data);
													sap.ui.getCore().setModel(dcsModel, "eDHR_DCS_M"+dcsName);
													
													var columnList = new sap.m.ColumnListItem();
													
													table.bindItems({
										                path: "eDHR_DCS_M"+dcsName+">/dcsRows/",
										                template: columnList,
										                
										            });
													
													for (var i = 0; i < dcsCols.length && i<7; i++) {
														table.addColumn(new sap.m.Column({
															header : new sap.m.Label({
																text : dcsCols[i].ModifiedAttributeName
															})
														}));

														columnList.addCell(new sap.m.Text({
															text : {
																path : "eDHR_DCS_M"+dcsName+">"+dcsCols[i].AttributeName
															}
														}));
														console.log('row :'+dcsCols[i].AttributeName);
													}
													screenAction.addItem(DCSText);
													//screenAction.addItem(table);
													screenAction.addItem(vbox);
													screenAction.addItem(cancelScreen);
														}
		
											});
								}
		
							}
						});
		
			
			}
		   
		   
		  function  checklist(){
			   
			   var viewData = {};
				viewData.EntityName = "ConfigurationValues";
				viewData.Condition = [ {
					ColumnName : "ConfigurationAttribute.AttributeName",
					Value : "CheckList"
				} ];
				viewData.Projection = {
					AttributeValues : true
				};
				$
						.ajax({
							type : "POST",
							url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

							contentType : "application/json",
							data : JSON
									.stringify(viewData),
							dataType : "json",

							success : function(
									data) {
								console
										.log(
												"CheckList Data",
												data);

								 CheckListArray = [];

								var results = data;
								console
										.log(
												"results length",
												results.length);

								if (results != null
										&& results.length > 0) {

									for (var index = 0; index < results.length; index++) {

										var configCheckListString = results[index].AttributeValues;
										if (configCheckListString != null
												&& configCheckListString != "") {
											var configCheckListStringArray = configCheckListString
													.split(";");

											for (var indexCheckList = 0; indexCheckList < (configCheckListStringArray.length - 1); indexCheckList++) {

												if (configCheckListStringArray[indexCheckList] != ""
														&& CheckListArray
																.indexOf(configCheckListStringArray[indexCheckList]) == -1)
													CheckListArray[CheckListArray.length] = configCheckListStringArray[indexCheckList];
											}
										}

									}
									
								

									for (var clIndex = 0; clIndex < CheckListArray.length; clIndex++) {

										loadCheckListData(CheckListArray[clIndex]);
								
										}
								
									}

							},
							error : function(
									response) {
								console
										.log(
												"Request Failed==>",
												response);

							},
						});
		   }
		   
		   
		   
		   
		  function loadCheckListData(checkListName) {
				var checkText = new sap.m.Text().addStyleClass("label2");
				checkText.setText(checkListName);
			   var checkListTable = new sap.m.Table({
					 growing : true,
					 mode : "SingleSelectLeft", 
					 width : "1400px",
					 growingThreshold : 4,
					 growingScrollToLoad : false
					 
				 });
				
			   var viewData = {};
				viewData.EntityName = "EQPCheckListData";
				viewData.Condition = [ {
					ColumnName : "EquipmentName",
					Value : equipmentName.getValue()
				}, {
					ColumnName : "CheckListName",
					Value : checkListName
				}  ];
				
				viewData.Projection = {
						
						CheckListItemName : true,
						CheckListItemValue : true,
						
						
					};
				$
						.ajax({
							type : "POST",
							url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

							contentType : "application/json",
							data : JSON
									.stringify(viewData),
							dataType : "json",

							success : function(
									data) {
								console
										.log(
												"CheckList Data",
												data);

								 CheckListArray = [];

								var results = data;
								console
										.log(
												"results length",
												results.length);

								if (results != null
										&& results.length > 0) {
									checklistPrint=data;
									console
											.log(
													"Check List Data-",
													data);
									var checkListModel = new sap.ui.model.json.JSONModel();
									
									
							
									if (data != null
											&& data.length > 0) {
										
										
										var checkListTable = new sap.m.Table();
									var checkListModel = new sap.ui.model.json.JSONModel();

									checkListModel.setData({checkRows:data});
									var columnList = new sap.m.ColumnListItem();
									sap.ui.getCore().setModel(checkListModel,"check_M"+checkListName);
									
								
									
									var checkListCols = [ {
										pathName : "check_M"+checkListName+">CheckListItemName",
										displayText : "CheckListItem Name"
									}, {
										pathName : "check_M"+checkListName+">CheckListItemValue",
										displayText : "CheckList Status"
									}		];
									
									//console.log("check_M"+checkListName+">/checkRows/");
									
									checkListTable.bindItems({
						                path:"check_M"+checkListName+">/checkRows/",
						                template: columnList,
						                
						            });
									
									for (var i = 0; i < checkListCols.length; i++) {
										checkListTable.addColumn(new sap.m.Column({
											header : new sap.m.Label({
												text : checkListCols[i].displayText
											})
										}));

										columnList.addCell(new sap.m.Text({
											text : {
												path : "check_M"+checkListName+">"+ checkListCols[i].pathName
											}
										}));
										//path : "eDHR_DCS_M"+dcsName+">"+dcsCols[i].AttributeName
										console.log('row :'+checkListCols[i].pathName);
									}
									//headTitle.setText('Check List['+checkListName+']');
									screenAction.addItem(checkText);
									screenAction.addItem(checkListTable);
									screenAction.addItem(cancelScreen);
															

									}
								}

							},
							error : function(
									response) {
								console
										.log(
												"Request Failed==>",
												response);

							},
						});


		   }
          		 
          	
          		  
          	        		return vbox;

          	}
					
					   
					}
				});