function initial(){
	
	console.log("testing");
	eDHRUnitNumber.setValue('');
	//eDHROrderLabel.setText('');
	eDHROrderNumber.setText('');
	//eDHROrderItemLabel.setText('');
	eDHROrderItemNumber.setText('');
	//eDHROrderDateLabel.setText('');
	eDHROrderDate.setText('');
	selecteDHRLabel.setText('');
	//selecteDHRInput.setText('');
	//selectEDHR.setText('');
	
}

	var vbox = null;
	var eDHRUnitNumber = null;
	var eDHROrderLabel = null;
	var eDHROrderNumber = null;
	var eDHROrderItemLabel = null;
	var eDHROrderItemNumber = null;
	var eDHROrderDateLabel = null;
	var eDHROrderDate = null;
	var selecteDHRLabel = null;
	var selecteDHRInput = null;
	var selectEDHR = null;

	var unitHistoryTable = new sap.m.Table("unitHistoryTable", {
		 growing : true,
			 mode : "SingleSelectLeft", 
			 width : "1200px",
			 growingThreshold : 4,
			 growingScrollToLoad : false
			 
			  /*selectionChange:function(oEvent) {			      				    	
			    	var oSelectedItem = oEvent.getParameter("listItem");			      						
					var unitNumber = oSelectedItem.getBindingContext().getProperty("UnitKey/UnitNumber");
					console.log(unitNumber);
					unitTextInput.setValue(unitNumber);
									      						
			    }*/
			 
		 });
var consumptionTable = new sap.m.Table({	
	growing : true,
	mode : "SingleSelectLeft", 
	width : "1200px",
	growingThreshold : 4,
	growingScrollToLoad : false
});
var commentsTable = new sap.m.Table({	
	growing : true,
	mode : "SingleSelectLeft", 
	width : "800px",
	growingThreshold : 4,
	growingScrollToLoad : false
});
var defectsTable = new sap.m.Table({	
	growing : true,
	mode : "SingleSelectLeft", 
	width : "800px",
	growingThreshold : 4,
	growingScrollToLoad : false
});
var scrapTable = new sap.m.Table({	
	growing : true,
	mode : "SingleSelectLeft", 
	width : "800px",
	growingThreshold : 4,
	growingScrollToLoad : false
});
var holdReleaseTable = new sap.m.Table({	
	growing : true,
	mode : "SingleSelectLeft", 
	width : "1200px",
	growingThreshold : 4,
	growingScrollToLoad : false
});
var ncrTable = new sap.m.Table({	
	growing : true,
	mode : "SingleSelectLeft", 
	width : "1000px",
	growingThreshold : 4,
	growingScrollToLoad : false
});

headTitle = new sap.m.Text().addStyleClass("label1");
var cancelScreen = new sap.m.Button({text:"Cancel",press:cancelView,type: sap.m.ButtonType.Reject}).addStyleClass("buttonStyle");
sap.ui.controller("app.view.eDHR", {

});




function cancelView(){
	screenAction.removeAllItems();
	screenAction.addItem(eDHRUnitLabel);
	screenAction.addItem(eDHRUnitNumber);
	screenAction.addItem(eDHROrderLabel);
	screenAction.addItem(eDHROrderNumber);
	screenAction.addItem(eDHROrderItemLabel);
	screenAction.addItem(eDHROrderItemNumber);
	screenAction.addItem(eDHROrderDateLabel);
	screenAction.addItem(eDHROrderDate);
	screenAction.addItem(selecteDHRLabel);
	screenAction.addItem(selecteDHRInput);
	screenAction.addItem(selectEDHR);
	
}
function searcheDHR() {
	selectedUnitNumber = eDHRUnitNumber.getValue();
	
	var historyModel = new sap.ui.model.json.JSONModel();
	var viewData = {};
	viewData.EntityName = "Unit";
	viewData.Condition = [ {
		ColumnName : "UnitNumber",
		Value : selectedUnitNumber
	} ];
	// viewData.OrderBy = [ {ColumnName : "UnitKey.UnitNumber",Desc:false}];
	viewData.Projection = {
		UnitKey : true,
		OrderItemObj : {
			OrderItemNumber : true,
			OrderKey : {
				OrderNumber : true,
				PlannedCompletionDate : true
			}
		}
	};

	$.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",

		success : function(data) {

			console.log("data==", data);
			if (data[0] == undefined && data[0] == null) {
				eDHROrderNumber.setText('');
				eDHROrderDate.setText('');
				eDHROrderItemNumber.setText('');
				sap.m.MessageToast.show('Please check Unit Number.');

			} else {
			unitKey = data[0].UnitKey;

			historyModel.setData(data[0]);

			sap.ui.getCore().setModel(historyModel, "unitModelValue");
			}
		},

		error : function(response) {
			console.log("Request Failed==>", response);

		},

	});
	eDHROrderNumber.bindProperty("text",
			"unitModelValue>/OrderItemObj/OrderKey/OrderNumber");

	eDHROrderDate.bindProperty("text",
			"unitModelValue>/OrderItemObj/OrderKey/PlannedCompletionDate");

	eDHROrderItemNumber.bindProperty("text",
			"unitModelValue>/OrderItemObj/OrderItemNumber");
	
}
function searchDetails() {

	console.log("eDHRUnitNumber qqww",eDHRUnitNumber.getValue());
	if(eDHRUnitNumber.getValue() ==null || eDHRUnitNumber.getValue() ==''){
		console.log("search details");
		sap.m.MessageToast.show('Invalid Unit Number.');
	}else{
	
	
		screenAction = sap.ui.getCore().byId("edhrHistory");
		// screenAction.removeAllItems();
		var viewData = {};
		viewData.EntityName = "Unit";
		viewData.Condition = [ {
			ColumnName : "UnitNumber",
			Value : selectedUnitNumber
		} ];
		// viewData.OrderBy = [ {ColumnName : "UnitKey.UnitNumber",Desc:false}];
		viewData.Projection = {
			UnitKey : true,
			OrderItemObj : {
				OrderItemNumber : true,
				OrderKey : {
					OrderNumber : true,
					PlannedCompletionDate : true
				}
			}
		};
		var DHRDetails = selecteDHRInput.getSelectedItem().getText();
		$.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

			contentType : "application/json",
			data : JSON.stringify(viewData),
			dataType : "json",

			success : function(data) {

				if (data[0] == undefined && data[0] == null) {
					eDHROrderNumber.setText('');
					eDHROrderDate.setText('');
					eDHROrderItemNumber.setText('');
					sap.m.MessageToast.show('Invalid Unit Number.');

				} else {
					if (DHRDetails == 'Unit History') {
						screenAction.removeAllItems();
						historyLoad();
					}
					if (DHRDetails == 'Data Collection Set') {
						screenAction.removeAllItems();
						dcsLoad();
					}
					
					if (DHRDetails == 'Check List') {
						screenAction.removeAllItems();
						checklistLoad();
					}
					if (DHRDetails == 'Consumption') {
						screenAction.removeAllItems();
						consumptionLoad();
					}
					if (DHRDetails == 'Comments') {
						screenAction.removeAllItems();
						commentsLoad();
					}
					if (DHRDetails == 'Defects') {
						screenAction.removeAllItems();
						defectsLoad();
					}
					if (DHRDetails == 'ScrapLog') {
						screenAction.removeAllItems();
						scrapLoad();
					}
					if (DHRDetails == 'HoldRelease Log') {
						screenAction.removeAllItems();
						holdReleaseLoad();
					}
					if (DHRDetails == 'NCR Log') {
						screenAction.removeAllItems();
						ncrLoad();
					}
					if (DHRDetails == '' && DHRDetails == null) {
						alert('Invalid Selection.');
					}
				}
			},

			error : function(response) {
				console.log("Request Failed==>", response);

			},

		});
	}
	

}

function getFields() {
	var items = [ new sap.ui.core.ListItem( {
		text : "Unit History"
	}), new sap.ui.core.ListItem({
		text : "Data Collection Set"
	}),new sap.ui.core.ListItem({
		text : "Check List"
	}), new sap.ui.core.ListItem({
		text : "Consumption"
	}), new sap.ui.core.ListItem( {
		text : "Comments"
	}), new sap.ui.core.ListItem({
		text : "Defects"
	}), new sap.ui.core.ListItem({
		text : "ScrapLog"
	}), new sap.ui.core.ListItem( {
		text : "HoldRelease Log"
	}), new sap.ui.core.ListItem( {
		text : "NCR Log"
	})

	];
	return items;
}
function historyLoad() {

	unitHistoryTable.removeAllColumns();
	var historyModel = new sap.ui.model.json.JSONModel();
	var viewData = {};
	viewData.EntityName = "Unit";
	viewData.Condition = [ {
		ColumnName : "UnitNumber",
		Value : selectedUnitNumber
	} ];
	// viewData.OrderBy = [ {ColumnName : "UnitKey.UnitNumber",Desc:false}];
	viewData.Projection = {
		UnitKey : true,
		OrderItemObj : {
			OrderItemNumber : true,
			OrderKey : {
				OrderNumber : true,
				PlannedCompletionDate : true
			}
		}
	};

	$
			.ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",

				success : function(data) {

					console.log("data==", data);

					unitKey = data[0].UnitKey;

					historyModel.setData(data[0]);

					sap.ui.getCore().setModel(historyModel, "unitModelValue");

					var viewData = {};
					viewData.EntityName = "UnitHistory";
					viewData.Condition = [ {
						ColumnName : "UnitKey.UnitKey",
						Value : unitKey
					} ];



					$
							.ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

								contentType : "application/json",
								data : JSON.stringify(viewData),
								dataType : "json",

								success : function(data) {
									
									var vbox = new sap.m.VBox({
										items : [
						                             scroll = new sap.m.ScrollContainer({
					      				 				  
						                            	width : screen.width+"px",
						                                 horizontal : true,
						                                 vertical : true,
					      				 				}),
			      				 					scroll.addContent(unitHistoryTable),
										         ],
								         justifyContent : sap.m.FlexJustifyContent.Start,
								         alignItems : sap.m.FlexAlignItems.Center
									});
									var unitHistoryModel = new sap.ui.model.json.JSONModel();

									unitHistoryModel.setData(data);
									var columnList = new sap.m.ColumnListItem();
									sap.ui.getCore().setModel(unitHistoryModel, "unitHistoryModel");
									unitHistoryTable.bindItems({
						                path: "unitHistoryModel>/",
						                template: columnList,
						                
						            });
									var colsArray = [ {
										pathName : "unitHistoryModel>CreationTime",
										displayText : "Creation Time"
									}, {
										pathName : "unitHistoryModel>EquipmentName",
										displayText : "Equipment Name"
									}, {
										pathName : "unitHistoryModel>ProductionLine",
										displayText : "Production Line"
									}, {
										pathName : "unitHistoryModel>Status",
										displayText : "Unit Status"
									}, {
										pathName : "unitHistoryModel>CurrentOperationName",
										displayText : "Operation Name"
									}, {
										pathName : "unitHistoryModel>QtyCreated",
										displayText : "QtyCreated"
									}, {
										pathName : "unitHistoryModel>QtyStarted",
										displayText : "QtyStarted"
									}, {
										pathName : "unitHistoryModel>QtyCompleted",
										displayText : "QtyCompleted"
									}, {
										pathName : "unitHistoryModel>EmployeeId",
										displayText : "Operator Name"
									}, {
										pathName : "unitHistoryModel>ESignature",
										displayText : "ESignature By"
									}

									];
									
									for (var i = 0; i < colsArray.length; i++) {
										unitHistoryTable.addColumn(new sap.m.Column({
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
									headTitle.setText('Unit History');
									screenAction.addItem(headTitle);
									//screenAction.addItem(unitHistoryTable);
									//screenAction.addItem(cancelScreen);
									
									screenAction.addItem(vbox);
									screenAction.addItem(cancelScreen);
								},
								error : function(response) {
									console.log("Request Failed==>", response);

								},
							});

				},

				error : function(response) {
					console.log("Request Failed==>", response);

				},

			});

}

function dcsLoad(){
	var viewData = {};
	viewData.EntityName = "Unit";
	viewData.Condition = [ {
		ColumnName : "UnitNumber",
		Value : selectedUnitNumber
	} ];
	// viewData.OrderBy = [ {ColumnName : "UnitKey.UnitNumber",Desc:false}];
	viewData.Projection = {
			UnitKey : true,
			OrderItemObj : {
				OrderItemNumber : true,
				OrderKey : {
					OrderNumber : true,
					PlannedCompletionDate : true
				}
			}
	};
	$
	.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",

		success : function(data) {
			if (unitKey != null) {

				var viewData = {};
				viewData.EntityName = "ConfigurationValues";
				viewData.Condition = [ {
					ColumnName : "ConfigurationAttribute.AttributeName",
					Value : "DataCollectionSet"
				} ];
				viewData.Projection = {
						AttributeValues : true
				};
				$
				.ajax({
					type : "POST",
					url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

					contentType : "application/json",
					data : JSON.stringify(viewData),
					dataType : "json",

					success : function(data) {
						console.log("Dcs Data",data);
						headTitle.setText('Data Collection Set');
						screenAction.addItem(headTitle);
						DataCollectionListArray = [];

						var results = data;
						console.log("results length",results.length);

						if (results != null
								&& results.length > 0) {
							
							
							for (var index = 0; index < results.length; index++) {

								var configDCSString = results[index].AttributeValues;
								if (configDCSString != null
										&& configDCSString != "") {
									var configDCSStringArray = configDCSString.split(";");

									for (var indexDCS = 0; indexDCS < (configDCSStringArray.length - 1); indexDCS++) {

										if (configDCSStringArray[indexDCS] != ""
											&& DataCollectionListArray
											.indexOf(configDCSStringArray[indexDCS]) == -1)
											DataCollectionListArray[DataCollectionListArray.length] = configDCSStringArray[indexDCS];
									}
								}

							}
							//loadDCSData("Laptop");
							for (var dcIndex = 0; dcIndex < DataCollectionListArray.length; dcIndex++) {

								loadDCSData(DataCollectionListArray[dcIndex]);
								
							}
							
						}
						
						

					},
					error : function(response) {
						console.log("Request Failed==>",
								response);

					},
				});

			}
		},

		error : function(response) {
			console.log("Request Failed==>", response);

		},

	});
}

function checklistLoad(){
	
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


// this function is use to load dcs data.
function loadCheckListData(checkListName) {



						var viewData = {};
						viewData.EntityName = "CheckListData";
						viewData.Condition = [ {
							ColumnName : "UnitKey",
							Value : unitKey
						}, {
							ColumnName : "CheckListName",
							Value : checkListName
						}  ];
						var checkText = new sap.m.Text().addStyleClass("label2");
						checkText.setText(checkListName);
						
						viewData.Projection = {
								
								//CheckListName:true,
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
															"Check List Data-",
															data);
											//var checkListModel = new sap.ui.model.json.JSONModel();
											
											
									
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
											screenAction.addItem(cancelScreen);
											
										}
									});
							
							
}

function defectsLoad() {

	defectsTable.removeAllColumns();
	var viewData = {};
	viewData.EntityName = "DefectLog";
	viewData.Match = {
		UnitHistoryObj : {
			UnitKey : {
				UnitKey : unitKey
			}
		}
	};
	/*viewData.EntityName = "DefectLog";
	viewData.Condition = [ {
		ColumnName : "UnitHistoryObj.UnitHistoryKey",
		Value : unitKey
	} ];*/
	
	//viewData.Projection={DefectCode:true,DefectContext : {EmployeeName : true},UnitHistoryObj:{CreationTime:true,CurrentOperationName:true}};
	viewData.Projection = {DefectCode : true,DefectContext : {EmployeeName : true},UnitHistoryObj : {CurrentOperationName : true,CreationTime : true	}};
	$.ajax({
		type : "POST",
		//url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
		url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",

		success : function(data) {

			console.log("Defact Data", data);
			var vbox = new sap.m.VBox({
				items : [
                             scroll = new sap.m.ScrollContainer({
  				 				  
                            	width : screen.width+"px",
                                 horizontal : true,
                                 vertical : true,
  				 				}),
			 					scroll.addContent(defectsTable),
				         ],
		         justifyContent : sap.m.FlexJustifyContent.Start,
		         alignItems : sap.m.FlexAlignItems.Center
			});

			var defectsModel = new sap.ui.model.json.JSONModel();

			defectsModel.setData(data);
			var columnList = new sap.m.ColumnListItem();
			sap.ui.getCore().setModel(defectsModel, "defectsModel");
			defectsTable.bindItems({
                path: "defectsModel>/",
                template: columnList,
                
            });
			var colsArray = [ {
				pathName : "defectsModel>DefectContext/EmployeeName",
				displayText : "Employee Name"
			}, {
				pathName : "defectsModel>DefectCode",
				displayText : "DefectCode"
			}, {
				pathName : "defectsModel>UnitHistoryObj/CreationTime",
				displayText : "Creation Time"
			}, {
				pathName : "defectsModel>UnitHistoryObj/CurrentOperationName",
				displayText : "Operation Name"
			}

			];
			
			for (var i = 0; i < colsArray.length; i++) {
				defectsTable.addColumn(new sap.m.Column({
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
			headTitle.setText('Defects');
			screenAction.addItem(headTitle);
			//screenAction.addItem(defectsTable);
			screenAction.addItem(vbox);
			screenAction.addItem(cancelScreen);
		},
		error : function(response) {
			console.log("Request Failed==>", response);

		},

	});
}

function ncrLoad() {
	ncrTable.removeAllColumns();
	var viewData = {};
	viewData.EntityName = "NCRLog";
	viewData.Condition = [ {
		ColumnName : "UnitObj.UnitKey",
		Value : unitKey
	} ];
	// viewData.Projection={DCSObj:{DcsName:true},OpenedAt:true,OpenedBy:true,NotifiedTo:true,Notification:true,NotificationSent:true,ClosedAt:true,ClosedBy:true};

	$.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",

		success : function(data) {

			console.log("NCR LOG Data-", data);
			var vbox = new sap.m.VBox({
				items : [
                             scroll = new sap.m.ScrollContainer({
  				 				  
                            	width : screen.width+"px",
                                 horizontal : true,
                                 vertical : true,
  				 				}),
			 					scroll.addContent(ncrTable),
				         ],
		         justifyContent : sap.m.FlexJustifyContent.Start,
		         alignItems : sap.m.FlexAlignItems.Center
			});

			var ncrModel = new sap.ui.model.json.JSONModel();

			ncrModel.setData(data);
			var columnList = new sap.m.ColumnListItem();
			sap.ui.getCore().setModel(ncrModel, "ncrModel");
			ncrTable.bindItems({
                path: "ncrModel>/",
                template: columnList,
                
            });
			var colsArray = [ {
				pathName : "ncrModel>DCSObj/DcsName",
				displayText : "DCS Name"
			}, {
				pathName : "ncrModel>OpenedAt",
				displayText : "OpenedAt"
			}, {
				pathName : "ncrModel>OpenedBy",
				displayText : "OpenedBy"
			}, {
				pathName : "ncrModel>NotifiedTo",
				displayText : "NotifiedTo"
			}, {
				pathName : "ncrModel>Notification",
				displayText : "Notification"
			}, {
				pathName : "ncrModel>NotificationSent",
				displayText : "NotificationSent"
			}, {
				pathName : "ncrModel>ClosedAt",
				displayText : "ClosedAt"
			}, {
				pathName : "ncrModel>ClosedBy",
				displayText : "ClosedBy"
			}

			];
			
			for (var i = 0; i < colsArray.length; i++) {
				ncrTable.addColumn(new sap.m.Column({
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
			headTitle.setText('NCR Log');
			screenAction.addItem(headTitle);
			//screenAction.addItem(ncrTable);
			screenAction.addItem(vbox);
			screenAction.addItem(cancelScreen);
		},
		error : function(response) {
			console.log("Request Failed==>", response);

		},

	});
}

function holdReleaseLoad() {
	holdReleaseTable.removeAllColumns();
	var viewData = {};
	viewData.EntityName = "UnitHoldReleaseLog";
	viewData.Condition = [ {
		ColumnName : "UnitKey.UnitKey",
		Value : unitKey
	} ];
	viewData.Projection = {
		HoldUser : true,
		HoldQty : true,
		HoldTime : true,
		HoldReasonCode : true,
		ReleaseUser : true,
		ReleaseQty : true,
		ReleaseTime : true,
		ReleaseReasonCode : true
	};

	$.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",

		success : function(data) {

			console.log("Hold and scraplog Data-", data);
			var vbox = new sap.m.VBox({
				items : [
                             scroll = new sap.m.ScrollContainer({
  				 				  
                            	width : screen.width+"px",
                                 horizontal : true,
                                 vertical : true,
  				 				}),
			 					scroll.addContent(holdReleaseTable),
				         ],
		         justifyContent : sap.m.FlexJustifyContent.Start,
		         alignItems : sap.m.FlexAlignItems.Center
			});

			var holdReleaseModel = new sap.ui.model.json.JSONModel();

			holdReleaseModel.setData(data);
			var columnList = new sap.m.ColumnListItem();
			sap.ui.getCore().setModel(holdReleaseModel, "holdReleaseModel");
			holdReleaseTable.bindItems({
                path: "holdReleaseModel>/",
                template: columnList,
                
            });
			var colsArray = [ {
				pathName : "holdReleaseModel>HoldUser",
				displayText : "Employee Name"
			}, {
				pathName : "holdReleaseModel>HoldQty",
				displayText : "HoldQty"
			}, {
				pathName : "holdReleaseModel>HoldTime",
				displayText : "Hold Time"
			}, {
				pathName : "holdReleaseModel>HoldReasonCode",
				displayText : "Hold Reason Code"
			}, {
				pathName : "holdReleaseModel>ReleaseUser",
				displayText : "Employee Name"
			}, {
				pathName : "holdReleaseModel>ReleaseQty",
				displayText : "ReleaseQty"
			}, {
				pathName : "holdReleaseModel>ReleaseTime",
				displayText : "Release Time"
			}, {
				pathName : "holdReleaseModel>ReleaseReasonCode",
				displayText : "Release Reason Code"
			}

			];
			
			for (var i = 0; i < colsArray.length; i++) {
				holdReleaseTable.addColumn(new sap.m.Column({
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
			headTitle.setText('HoldRelease Log');
			screenAction.addItem(headTitle);
			//screenAction.addItem(holdReleaseTable);
			screenAction.addItem(vbox);
			screenAction.addItem(cancelScreen);
		},
		error : function(response) {
			console.log("Request Failed==>", response);

		},

	});
}

function scrapLoad() {
	scrapTable.removeAllColumns();
	var viewData = {};
	viewData.EntityName = "UnitScrapLog";
	viewData.Condition = [ {
		ColumnName : "UnitKey.UnitKey",
		Value : unitKey
	} ];
	viewData.Projection = {
		ScrapUser : true,
		ScrapQty : true,
		ScrapTime : true,
		ScrapReasonCode : true
	};

	$.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",

		success : function(data) {

			var vbox = new sap.m.VBox({
				items : [
                             scroll = new sap.m.ScrollContainer({
  				 				  
                            	width : screen.width+"px",
                                 horizontal : true,
                                 vertical : true,
  				 				}),
			 					scroll.addContent(scrapTable),
				         ],
		         justifyContent : sap.m.FlexJustifyContent.Start,
		         alignItems : sap.m.FlexAlignItems.Center
			});

			console.log("ScrapLog Data-", data);
			var scrapModel = new sap.ui.model.json.JSONModel();

			scrapModel.setData(data);
			var columnList = new sap.m.ColumnListItem();
			sap.ui.getCore().setModel(scrapModel, "scrapModel");
			scrapTable.bindItems({
                path: "scrapModel>/",
                template: columnList,
                
            });
			var colsArray = [ {
				pathName : "scrapModel>ScrapUser",
				displayText : "Employee Name"
			}, {
				pathName : "scrapModel>ScrapQty",
				displayText : "ScrapQty"
			}, {
				pathName : "scrapModel>ScrapTime",
				displayText : "Scrap Time"
			}, {
				pathName : "scrapModel>ScrapReasonCode",
				displayText : "Scrap Reason Code"
			}

			];
			
			for (var i = 0; i < colsArray.length; i++) {
				scrapTable.addColumn(new sap.m.Column({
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
			headTitle.setText('Scrap Log');
			screenAction.addItem(headTitle);
			//screenAction.addItem(scrapTable);
			screenAction.addItem(vbox);
			screenAction.addItem(cancelScreen);
		},
		error : function(response) {
			console.log("Request Failed==>", response);

		},

	});
}

function commentsLoad() {
	commentsTable.removeAllColumns();
	var viewData = {};
	viewData.EntityName = "Comments";
	viewData.Condition = [ {
		ColumnName : "UnitKey.UnitKey",
		Value : unitKey
	} ];
	viewData.Projection = {
		ContextObj : {
			EmployeeName : true
		},
		Comment : true,
		CreationTime : true,
		CollectedAt : true
	};
	// EmployeeName:true,Comments: true,CreationTime:true,CollectedAt:true};

	$.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",

		success : function(data) {

			console.log("Comment Data", data);
			
			var vbox = new sap.m.VBox({
				items : [
                             scroll = new sap.m.ScrollContainer({
  				 				  
                            	width : screen.width+"px",
                                 horizontal : true,
                                 vertical : true,
  				 				}),
			 					scroll.addContent(commentsTable),
				         ],
		         justifyContent : sap.m.FlexJustifyContent.Start,
		         alignItems : sap.m.FlexAlignItems.Center
			});


			var commentsModel = new sap.ui.model.json.JSONModel();

			commentsModel.setData(data);
			var columnList = new sap.m.ColumnListItem();
			sap.ui.getCore().setModel(commentsModel, "commentsModel_M");
			commentsTable.bindItems({
                path: "commentsModel_M>/",
                template: columnList,
                
            });
			var colsArray = [ {
				pathName : "commentsModel_M>ContextObj/EmployeeName",
				displayText : "Employee Name"
			}, {
				pathName : "commentsModel_M>Comment",
				displayText : "Comments"
			}, {
				pathName : "commentsModel_M>CreationTime",
				displayText : "CreationTime"
			}, {
				pathName : "commentsModel_M>CollectedAt",
				displayText : "Collected At"
			}

			];
			
			for (var i = 0; i < colsArray.length; i++) {
				commentsTable.addColumn(new sap.m.Column({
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
			headTitle.setText('Comments');
			screenAction.addItem(headTitle);
			//screenAction.addItem(commentsTable);
			screenAction.addItem(vbox);
			screenAction.addItem(cancelScreen);
		},
		error : function(response) {
			console.log("Request Failed==>", response);

		},

	});

}

function consumptionLoad() {
	consumptionTable.removeAllColumns();
	var viewData = {};
	viewData.EntityName = "ConsumptionRecord";
	viewData.Condition = [ {
		ColumnName : "UnitKey.UnitKey",
		Value : unitKey
	} ];
	viewData.Projection = {
		ConsumedPart : {
			PartName : true
		},
		BomItemKey : {
			BomItemName : true,
			Sequence : true
		},
		ConsumedQty : true,
		PlannedQty : true,
		ConsumptionStartTime : true,
		ConsumptionEndTime : true,
		WorkFlowStep : true,
		Actions : true,
		Comments : true
	};
	$.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",

		success : function(data) {
			console.log("consiotion Data--", data);
			
			var vbox = new sap.m.VBox({
				items : [
                             scroll = new sap.m.ScrollContainer({
  				 				  
                            	width : screen.width+"px",
                                 horizontal : true,
                                 vertical : true,
  				 				}),
			 					scroll.addContent(consumptionTable),
				         ],
		         justifyContent : sap.m.FlexJustifyContent.Start,
		         alignItems : sap.m.FlexAlignItems.Center
			});


			var consumptionModel = new sap.ui.model.json.JSONModel();

			
			consumptionModel.setData(data);
			var columnList = new sap.m.ColumnListItem();
			sap.ui.getCore().setModel(consumptionModel, "consumptionModel");
			consumptionTable.bindItems({
                path: "consumptionModel>/",
                template: columnList,
                
            });
			var colsArray = [ {
				pathName : "consumptionModel>ConsumedPart/PartName",
				displayText : "Part Name"
			}, {
				pathName : "consumptionModel>BomItemKey/BomItemName",
				displayText : "Bom Item Name"
			}, {
				pathName : "consumptionModel>ConsumedQty",
				displayText : "ConsumedQty"
			}, {
				pathName : "consumptionModel>PlannedQty",
				displayText : "PlannedQty"
			},
			{
				pathName : "consumptionModel>ConsumptionStartTime",
				displayText : "Consumption Start Time"
			},
			{
				pathName : "consumptionModel>ConsumptionEndTime",
				displayText : "Consumption End Time"
			},
			{
				pathName : "consumptionModel>Actions",
				displayText : "Actions"
			},
			{
				pathName : "consumptionModel>Comments",
				displayText : "Comments"
			}

			];
			
			for (var i = 0; i < colsArray.length; i++) {
				consumptionTable.addColumn(new sap.m.Column({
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
			headTitle.setText('Consumption');
			screenAction.addItem(headTitle);
			screenAction.addItem(vbox);
			//screenAction.addItem(consumptionTable);
			screenAction.addItem(cancelScreen);
			
		},
		error : function(response) {
			console.log("Request Failed==>", response);

		},

	});
}

function loadDCSData(dcsName) {

	var viewData = {};
	viewData.EntityName = "DataCollectionSetAttribute";
	viewData.Condition = [ {
		ColumnName : "DcsName",
		Value : dcsName
	} ];
	viewData.Projection = {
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

					console.log("DCSTABLE DATA-", data);
					var table = new sap.m.Table({
						 growing : true,
						 mode : "SingleSelectLeft", 
						 width : "1400px",
						 growingThreshold : 4,
						 growingScrollToLoad : false
						 
					 });
					//table.setVisibleRowCount(1);
					var DCSText = new sap.m.Text().addStyleClass("label2");
					DCSText.setText(dcsName);
					
					 
					//layoutDCS.createRow(createPanelAndAddObject(dcsName, table));

					var dcsModel = new sap.ui.model.json.JSONModel();
					var dcsCols = data;
					if (data != null && data.length > 0) {

						var firstColumn = [ {
							"AttributeName" : "SerialNumber",
							"ModifiedAttributeName" : "SerialNumber"

						} ];
						for (var index = 0; dcsCols.length > index; index++) {
							var currentRow = dcsCols[index];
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
										+ currentRow.DefaultValue + "]";
								firstColumn.push(dcsCols[index]);
							} else if (currentRow.AttributeName != null) {
								dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
										+ "["
										+ "Def:"
										+ currentRow.DefaultValue + "]";
								firstColumn.push(dcsCols[index]);
							}

							if (currentRow.AttributeType != null
									&& currentRow.AttributeType == "LocalDate")

							{
								dateAttributes[dateAttributes.length] = currentRow.AttributeName;
							}
						}
						var operationColumn = {
								"AttributeName" : "OperationName",
								"ModifiedAttributeName" : "OperationName"

							};
							
							firstColumn.push(operationColumn);
							var currentimeColumn = {
									"AttributeName" : "DataCollectedTime",
									"ModifiedAttributeName" : "DataCollectedTime"

								};
						firstColumn.push(currentimeColumn);
						dcsCols = firstColumn;

						console.log("dcsCols", dcsCols);
						console.log("unitKey inside DCS=" + unitKey);

						var viewData = {};
						viewData.EntityName = dcsName;
						
						viewData.Cmd = "GET";
						viewData.UnitKey = unitKey;

						$
								.ajax({
									type : "POST",
									url : "/AtachiNGIMES/xsds/designer/AddOrRemoveDCSDataService.xsjs",

									contentType : "application/json",
									data : JSON.stringify(viewData),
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
											},
									error : function(response) {
										console.log("Request Failed==>",
												response);
										if (response.responseText
												.indexOf('<html>') == -1)
											console.log(JSON
															.stringify(response.responseText));
										else
											console.log("Invalid Service Name");
									},

								});
					}

				},
				error : function(response) {
					console.log("Request Failed==>", response);

				},
			});
	

	

	

}