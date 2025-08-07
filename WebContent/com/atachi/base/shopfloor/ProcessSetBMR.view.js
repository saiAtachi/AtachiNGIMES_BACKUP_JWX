var BMR_UNIT_NUMBER = null;
var RECIPE_PENAL_OBJ = null;
var Weighing_PENAL_OBJ = null;
var weighingPanel =null;

sap.ui.jsview("com.atachi.base.shopfloor.ProcessSetBMR", {
	getControllerName : function() {
		return "com.atachi.base.shopfloor.ProcessSetBMR";
	},
	createContent : function(oController) {

		
		
		var layout = null;
		var unitNumberLabel = null;
		var unitNumberTF = null;
		var serverResponse = null;
		layout = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '1070px',
			columns : 6,
			widths : [ '100px', '160px', '160px', '160px', '160px', '160px' ]
		});
		layout1 = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '1070px',
			columns : 6,
			widths : [ '100px', '160px', '160px', '160px', '160px', '160px' ]
		});

		unitNumberLabel = new sap.ui.commons.Label({
			text : "Batch Number:"
		});

		unitNumberTF = new sap.ui.commons.TextField({
			
		});
	unitNumberBtn = new sap.ui.commons.Button({
			text : "Search",
			press : function() {
				if (unitNumberTF.getValue() != null && unitNumberTF.getValue() != '') {
					serverResponse.setText("");
					onChangeUnitNumber(unitNumberTF.getValue());
				} else
					serverResponse.setText("Please Enter the Lot Number.");

			}

		});
		serverResponse = new sap.ui.commons.TextView({
			design : sap.ui.commons.TextViewDesign.H5
		});
		var flag = true;
		var flag1 = true;
		serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
		serverResponseDT1 = new sap.ui.commons.layout.MatrixLayoutCell();
		recipesMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		weighingMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		abbreviationMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		function onChangeUnitNumber(unitNumber) {
			serverResponseDT.removeAllContent();	
			
			
			 abbreviationPanel = new sap.ui.commons.Panel({height:'200px'});
		      abbreviationPanel.setTitle(new sap.ui.core.Title({
					text : "Abbreviation:"
				}));											
				var view = sap.ui.view({viewName : "com.atachi.base.shopfloor.bmr.Abbreviation",
					type : sap.ui.core.mvc.ViewType.JS
				});											
				abbreviationPanel.addContent(view);
				abbreviationMLC.removeAllContent();											
				abbreviationMLC.setColSpan(10);
				abbreviationMLC.addContent(abbreviationPanel);
				layout.createRow(abbreviationMLC);
			
			if(unitNumber!=null)
			{
				BMR_UNIT_NUMBER = unitNumber;
				var Quantity=null;
				if (ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity != undefined) {
					Quantity=ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity;
				}
				var receipePanel = new sap.ui.commons.Panel({height:'120px'});
				receipePanel.setTitle(new sap.ui.core.Title({
					text : "Receipes::"+BMR_UNIT_NUMBER+"("+"Bill Of Materials(Quantity/"+Quantity+"Kg)"
				}));
				receipePanel.addStyleClass("bmrDataOk");
				var view1 = sap.ui.view({viewName : "com.atachi.base.shopfloor.bmr.Recipes",
					type : sap.ui.core.mvc.ViewType.JS
				});											
				receipePanel.addContent(view1);
				recipesMLC.removeAllContent();											
				recipesMLC.setColSpan(10);
				recipesMLC.addContent(receipePanel);
				layout.createRow(recipesMLC);
		    }
			
			
			if(unitNumber!=null)
			{
			    BMR_UNIT_NUMBER = unitNumber;
				weighingPanel = new sap.ui.commons.Panel({height:'200px'});
				weighingPanel.setTitle(new sap.ui.core.Title({
					text : "Weighing And Dispensing:"+BMR_UNIT_NUMBER
				}));											
				var view = sap.ui.view({viewName : "com.atachi.base.shopfloor.bmr.Weighing and Dispensing",
					type : sap.ui.core.mvc.ViewType.JS
				});											
				weighingPanel.addContent(view);
				weighingMLC.removeAllContent();											
				weighingMLC.setColSpan(10);
				weighingMLC.addContent(weighingPanel);
				layout.createRow(weighingMLC);
			}
			if(unitNumber!=null)
			{
			    BMR_UNIT_NUMBER = unitNumber;
				imgPanel = new sap.ui.commons.Panel({height:'200px'});
				imgPanel.setTitle(new sap.ui.core.Title({
					text : "Image:"
				}));											

				var fileLayout = new sap.ui.commons.layout.MatrixLayout();
				var imageCell = new sap.ui.commons.layout.MatrixLayoutCell();
				var type = "image/png";	
				//var workInsName = workInsNameCombo.getValue();
				var fileService = "/"+schemaPackName+"/xsds/shopfloor/bmrItemDownloadFileService.xsjs?BmrItemName="
						+"BmrItem2"// workInsName
						+ "&ReloadCount="
						+ (++ReloadCount);

				if (type == 'image/jpeg' || type == 'image/png') {

					var oImg = new sap.ui.commons.Image({
						src : fileService,
						alt : "BmrItem2" + "_"
								+ "BmrItem2",
						tooltip : 'Picture of Contact',
						height : '350px',
						width : '500px'
					});

					imageCell.removeAllContent();
					imageCell.setColSpan(2);
					imageCell.addContent(oImg);

					fileLayout.createRow(imageCell);
					imgPanel.addContent(fileLayout);
					oImg.rerender();
					console.log('image created and placed'
							+ fileService);
					weighingMLC.setColSpan(10);
					weighingMLC.addContent(imgPanel);
					layout.createRow(weighingMLC);
					
				}
					else {
					mbox("File Not Found", workInsName,
							"File was not found,Please try to upload again.");
				}

				console.log("fileDialog setDialogComponents1.");

			
			}
			
			var llcviewData = {};
			llcviewData.BatchNumber = unitNumber;
			llcviewData.schemaName = schemaPackName;
			llcviewData.cdsName = cdsName;
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/shopfloor/RetrieveLLCSetBMR.xsjs",
				contentType : "application/json",
				data : JSON.stringify(llcviewData),
				dataType : "json",
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
				},
				complete : function(data) {
					sap.ui.core.BusyIndicator.hide();
				},
				success : function(datavalue) {
					
					tempProcessStepName = datavalue[0].ProcessStep;
					//tempSetName = data[0].SetName;
					
					var operationPanel = new sap.ui.commons.Panel({
						height : '200px'
					});
					operationPanel.setTitle(new sap.ui.core.Title({
						text : unitNumber + "_Line Clearance Check_" + datavalue[0].ProcessStep
					}));

					var oMatrix = new sap.ui.commons.layout.MatrixLayout({
						layoutFixed : true,
						width : '600px',
						columns : 7
					});
					oMatrix.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');
                  	operationPanel.addContent(oMatrix);
					serverResponseDT.setColSpan(10);
					serverResponseDT.addContent(operationPanel);
					for (var i = 0; i < datavalue.length; i++) {

						if (tempProcessStepName == datavalue[i].ProcessStep) {
							addLLCDataToLayout(datavalue[i],oMatrix);

						} else {
							flag = true;
							operationPanel = new sap.ui.commons.Panel({
								height : '200px'
							});
							operationPanel.setTitle(new sap.ui.core.Title({
								text : unitNumber + "_Line Clearance Check_"+datavalue[i].ProcessStep
							}));
							
							var oMatrix = new sap.ui.commons.layout.MatrixLayout({
								layoutFixed : true,
								width : '600px',
								columns : 7
							});
							oMatrix.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');

						  	operationPanel.addContent(oMatrix);
							serverResponseDT.setColSpan(10);
							serverResponseDT.addContent(operationPanel);
							addLLCDataToLayout(datavalue[i],oMatrix);
							
							tempProcessStepName = datavalue[i].ProcessStep;
							
						}

					}
				}
			});
			
			
			
			var viewData = {};
			viewData.BatchNumber = unitNumber;
			viewData.schemaName = schemaPackName;
			viewData.cdsName = cdsName;
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/shopfloor/RetrieveProcessSetBMR.xsjs",
				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
				},
				complete : function(data) {
					sap.ui.core.BusyIndicator.hide();
				},
				success : function(data) {
					console.log("Hi", data);
					
					var tempProcessStepName = "";
					var tempSetName = "";
					
					if (data.length > 0) {
						
						tempProcessStepName = data[0].ProcessStep;
						tempSetName = data[0].SetName;
						
						var operationPanel = new sap.ui.commons.Panel({
							height : '200px'
						});
						operationPanel.setTitle(new sap.ui.core.Title({
							text : unitNumber + "_" + data[0].ProcessStep
						}));
						var setPanel = new sap.ui.commons.Panel({
							height : '200px'
						});
						setPanel.setTitle(new sap.ui.core.Title({
							text : unitNumber + "_" + data[0].SetName
						}));
						var oMatrix = new sap.ui.commons.layout.MatrixLayout({
							layoutFixed : true,
							width : '600px',
							columns : 7
						});
						oMatrix.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');
                      	setPanel.addContent(oMatrix);
						operationPanel.addContent(setPanel);
						serverResponseDT.setColSpan(10);
						serverResponseDT.addContent(operationPanel);
						
						for (var i = 0; i < data.length; i++) {

							if (tempProcessStepName == data[i].ProcessStep) {
								if (tempSetName == data[i].SetName) {
									addDataToLayout(data[i],oMatrix);

										
								} else {
									flag = true;
									var setPanel = new sap.ui.commons.Panel({
										height : '200px'
									});
									setPanel.setTitle(new sap.ui.core.Title({
										text : unitNumber + "_" + data[i].SetName
									}));
									var oMatrix = new sap.ui.commons.layout.MatrixLayout({
										layoutFixed : true,
										width : '600px',
										columns : 7
									});
									oMatrix.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');
                                 	setPanel.addContent(oMatrix);
									operationPanel.addContent(setPanel);
									serverResponseDT.setColSpan(10);
									serverResponseDT.addContent(operationPanel);
									addDataToLayout(data[i],oMatrix);

									tempSetName = data[i].SetName;
									
								}

							} else {
								flag = true;
								operationPanel = new sap.ui.commons.Panel({
									height : '200px'
								});
								operationPanel.setTitle(new sap.ui.core.Title({
									text : unitNumber + "_" + data[i].ProcessStep
								}));
								
								var setPanel = new sap.ui.commons.Panel({
									height : '200px'
								});
								setPanel.setTitle(new sap.ui.core.Title({
									text : unitNumber + "_" + data[i].SetName
								}));
								var oMatrix = new sap.ui.commons.layout.MatrixLayout({
									layoutFixed : true,
									width : '600px',
									columns : 7
								});
								oMatrix.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');

							    //	var bold = sap.ui.commons.LabelDesign.Bold;

								
								setPanel.addContent(oMatrix);
								operationPanel.addContent(setPanel);
								serverResponseDT.setColSpan(10);
								serverResponseDT.addContent(operationPanel);
								addDataToLayout(data[i],oMatrix);
								
								tempProcessStepName = data[i].ProcessStep;
								tempSetName = data[i].SetName;
							}

						}
					} else {
						mbox("INFO", "Process Data Set Not Available", "There is no data available for this batch number " + unitNumberTF.getValue());
					}
					layout.createRow(serverResponseDT);

				}
			});
			
			
			
			
			
			

		}

		
		function addLLCDataToLayout(data,layout)
		{
			var bold = sap.ui.commons.LabelDesign.Bold;
				if (flag1) {
				layout.createRow(new sap.ui.commons.Label({
					text : "Parameter",
					design : bold
				}), new sap.ui.commons.Label({
					text : "Observations",
					design : bold
				}), new sap.ui.commons.Label({
					text : "StartTime",
					design : bold
				}), new sap.ui.commons.Label({
					text : "FinishTime",
					design : bold
				}), new sap.ui.commons.Label({
					text : "DoneBy",
					design : bold
				}), new sap.ui.commons.Label({
					text : "CheckedBy",
					design : bold
				}), new sap.ui.commons.Label({
					text : "Date",
					design : bold
				}));
				flag1 = false;
			}

			var keyLabel = new sap.ui.commons.Label({
				text : data.Parameter
			});
			keyLabel.setDesign(sap.ui.commons.LabelDesign.Bold);

			var valueLabel = new sap.ui.commons.TextField({
				width : "50px",
				enabled : false
			});
			valueLabel.setValue(data.Observations);

			var startTimeLabel = new sap.ui.commons.Label({
				text : data.StartTimeStamp
			});
			var finishTimeLabel = new sap.ui.commons.Label({
				text : data.FinishTimeStamp
			});
			var donebyLabel = new sap.ui.commons.Label({
				text : data.CreatedBy
			});
			var checkedbyLabel = new sap.ui.commons.Label({
				text : data.CheckedBy
			});
			var dateLabel = new sap.ui.commons.Label({
				text : data.CreatedTimeStamp
			});

			layout.createRow(keyLabel, valueLabel, startTimeLabel, finishTimeLabel, donebyLabel, checkedbyLabel, dateLabel);

		
		}
		
		function addDataToLayout(data,layout)
		{
			var bold = sap.ui.commons.LabelDesign.Bold;
		if (data.Key == 'HeaderText') {
			var freeTextData = new sap.ui.commons.TextView({
				design : sap.ui.commons.TextViewDesign.H2,
				text : data.Value
			});
			var oCell = new sap.ui.commons.layout.MatrixLayoutCell({
				colSpan : 10
			});
			oCell.addContent(freeTextData);
			layout.createRow(oCell);

		} else {

			if (flag) {
				layout.createRow(new sap.ui.commons.Label({
					text : "Process",
					design : bold
				}), new sap.ui.commons.Label({
					text : "Observation",
					design : bold
				}), new sap.ui.commons.Label({
					text : "StartTime",
					design : bold
				}), new sap.ui.commons.Label({
					text : "FinishTime",
					design : bold
				}), new sap.ui.commons.Label({
					text : "DoneBy",
					design : bold
				}), new sap.ui.commons.Label({
					text : "CheckedBy",
					design : bold
				}), new sap.ui.commons.Label({
					text : "Date",
					design : bold
				}));
				flag = false;
			}

			var keyLabel = new sap.ui.commons.Label({
				text : data.Key
			});
			keyLabel.setDesign(sap.ui.commons.LabelDesign.Bold);

			var valueLabel = new sap.ui.commons.TextField({
				width : "50px",
				enabled : false
			});
			valueLabel.setValue(data.Value);

			var startTimeLabel = new sap.ui.commons.Label({
				text : data.StartTimeStamp
			});
			var finishTimeLabel = new sap.ui.commons.Label({
				text : data.FinishTimeStamp
			});
			var donebyLabel = new sap.ui.commons.Label({
				text : data.CreatedBy
			});
			var checkedbyLabel = new sap.ui.commons.Label({
				text : data.CheckedBy
			});
			var dateLabel = new sap.ui.commons.Label({
				text : data.CreatedTimeStamp
			});

			layout.createRow(keyLabel, valueLabel, startTimeLabel, finishTimeLabel, donebyLabel, checkedbyLabel, dateLabel);

		}
		}
		
		
		
		
		
		
		
		
		
		
		
		
		var bmrObject = null;
		var bmrRequest = {};
		bmrRequest.EntityName = "BmrItem";
		bmrRequest.Condition = [ {
			ColumnName : "OperationName",
			Value : SHOPFLOOR_OPERATION_NAME
		} ];
		bmrRequest.Match = {
			BmrName : {
				WorkFlowName : CONTEXT_OBJECT.WorkFlowName
			}
		};
		bmrRequest.schemaName = schemaPackName;
		bmrRequest.cdsName = cdsName;
		$.ajax({
			type : "POST",
			url : "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",

			contentType : "application/json",
			data : JSON.stringify(bmrRequest),
			dataType : "json",
			asynce : false,
			beforeSend : function(data) {
				sap.ui.core.BusyIndicator.show(0);
			},
			complete : function(data) {
				sap.ui.core.BusyIndicator.hide();
			},
			success : function(data) {
				if (data.length > 0) {
					bmrObject = data[0];

					if (bmrObject != null) {
						var wiPanel = new sap.ui.commons.Panel();
						wiPanel.setTitle(new sap.ui.core.Title({
							text : "Work Instructions"
						}));
						var wiArr = [];
						if (bmrObject.WorkInstructionName1 != null && bmrObject.WorkInstructionName1 != "")
							wiArr[wiArr.length] = bmrObject.WorkInstructionName1;
						if (bmrObject.WorkInstructionName2 != null && bmrObject.WorkInstructionName2 != "")
							wiArr[wiArr.length] = bmrObject.WorkInstructionName2;
						var oAttributeMapData = {};
						oAttributeMapData.EntityName = "WorkInstruction";
						oAttributeMapData.Condition = [ {
							ColumnName : "WorkInstructionName",
							Value : wiArr,
							ConType : "or"
						} ];
						oAttributeMapData.schemaName = schemaPackName;
						oAttributeMapData.cdsName = cdsName;
						$.ajax({
							type : "POST",
							url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",

							contentType : "application/json",
							data : JSON.stringify(oAttributeMapData),
							dataType : "json",
							async : false,
							beforeSend : function(data) {
								sap.ui.core.BusyIndicator.show(0);
							},
							complete : function(data) {
								sap.ui.core.BusyIndicator.hide();
							},
							success : function(data) {

								for (var wiIndex = 0; wiIndex < data.length; wiIndex++) {
									if (data[wiIndex].IsFreeText == "TRUE") {

										var freeTextData = new sap.ui.commons.TextView({
											design : sap.ui.commons.TextViewDesign.H3,
											text : data[wiIndex].FreeTextArea
										});
										var wiPanel = new sap.ui.commons.Panel({
											height : '120px'
										});

										wiPanel.setTitle(new sap.ui.core.Title({
											text : data[wiIndex].WorkInstructionName
										}));
										var wiPanelMLC = new sap.ui.commons.layout.MatrixLayoutCell();
										wiPanelMLC.setColSpan(10);

										wiPanel.addContent(freeTextData);
										wiPanelMLC.addContent(wiPanel);
										layout.createRow(wiPanelMLC);
									}
								}

							},
						});
					} else {
						mbox("INFO", "BMR Configuration Not Available", "Configure BMR Items in Designer Tab");
					}
				}

			}
		});

		function createPanelAndAddObject(panelDesc) {
			var panel = new sap.ui.commons.Panel();
			panel.setTitle(new sap.ui.core.Title({
				text : panelDesc
			}));
			panel.addStyleClass("SP_EDHR_UnitHistoryTable");
			panel.removeAllContent();
			panel.addContent(contentObj);
			return panel;
		}

		layout.createRow(unitNumberLabel, unitNumberTF, unitNumberBtn);
		var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		serverResponseMLC.setColSpan(6);
		serverResponseMLC.addContent(serverResponse);
		layout.createRow(serverResponseMLC);

		return layout;
	}
});