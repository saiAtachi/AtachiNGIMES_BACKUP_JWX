var BMR_UNIT_NUMBER = null;
var DcsName1        = null;
var DcsName2        = null;
var RECIPE_PENAL_OBJ = null;
var Weighing_PENAL_OBJ = null;

var DCS_PANEL_OBJ1 = null;
var DCS_PANEL_OBJ2 = null;

var DCS_GRAPH_PANEL_OBJ1 =null;
var DCS_GRAPH_PANEL_OBJ2 =null;

var ABBREVIATION_PANEL_OBJ  =null;
var RECIPES_PANEL_OBJ       =null;
var WEIGHING_PANEL_OBJ      =null;


var bold = sap.ui.commons.LabelDesign.Bold;
sap.ui.jsview("com.atachi.base.shopfloor.ProcessSetBMR1", {
	getControllerName : function() {
		return "com.atachi.base.shopfloor.ProcessSetBMR1";
	},
	createContent : function(oController) {
		
		var flag1 = true;
		var flag2 = true;
		
		var bmrItemName  = null;
		var dcsArray = [];
		var lccArray = [];
		var ycrArray = [];
		var pdsArray = [];		
		var unitDataTable = null;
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
					flag1 = true;
					flag2 = true;
					onChangeUnitNumber(unitNumberTF.getValue());
				} else
					serverResponse.setText("Please Enter the Lot Number.");

			}

		});
		serverResponse = new sap.ui.commons.TextView({
			design : sap.ui.commons.TextViewDesign.H5
		});
		var flag = true;	
		var fileLayout = new sap.ui.commons.layout.MatrixLayout();
		var imageCell = new sap.ui.commons.layout.MatrixLayoutCell();
		
		var fileLayout1 = new sap.ui.commons.layout.MatrixLayout();
		var imageCell1 = new sap.ui.commons.layout.MatrixLayoutCell();
		
		serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
		serverResponseDT1 = new sap.ui.commons.layout.MatrixLayoutCell();
		recipesMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		weighingMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		dcsMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		dcsMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
		imageMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		imageMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
		abbreviationMLC = new sap.ui.commons.layout.MatrixLayoutCell();		
		graphMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		graphMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
		deviationMLC = new sap.ui.commons.layout.MatrixLayoutCell();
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
						bmrItemName   = bmrObject.BmrItemName;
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
											height : '200px'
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
		
		
		function onChangeUnitNumber(unitNumber) 
		{
			    serverResponseDT.removeAllContent();	
			    
			    BMR_UNIT_NUMBER = unitNumber;
				var Quantity=null;
				if (ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity != undefined) {
					Quantity=ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity;
				}
				
				//---------------------------------------------------------------------------
			  
				
				ABBREVIATION_PANEL_OBJ = createPanelAndView("Abbreviation", "com.atachi.base.shopfloor.bmrReport.Abbreviation");
				abbreviationMLC.removeAllContent();
				abbreviationMLC.setColSpan(10);
				abbreviationMLC.addContent(ABBREVIATION_PANEL_OBJ);
				layout.createRow(abbreviationMLC);
				//---------------------------------------------------------------------------
				//---------------------------------------------------------------------------
			
				
				
				RECIPES_PANEL_OBJ = createPanelAndView("Receipes::"+BMR_UNIT_NUMBER, "com.atachi.base.shopfloor.bmrReport.Recipes");
				recipesMLC.removeAllContent();
				recipesMLC.setColSpan(10);
				recipesMLC.addContent(RECIPES_PANEL_OBJ);
				layout.createRow(recipesMLC);
				//---------------------------------------------------------------------------
			
				if (bmrObject != null) 
				{
			
					/*if (bmrObject.DCSName1 != null && bmrObject.DCSName1 != "")
					{
						var dcsPanel = new sap.ui.commons.Panel({height:'200px'});
				   		var graphPanel = new sap.ui.commons.Panel({height:'400px'});
				   		dcsItems(unitNumber,bmrObject.DCSName1,dcsPanel,graphPanel,dcsMLC,graphMLC);
					}*/
					/*if (bmrObject.DCSName2 != null && bmrObject.DCSName2 != "")
					{
						 var dcsPanel1 = new sap.ui.commons.Panel({height:'200px'});
				   		 var graphPanel1 = new sap.ui.commons.Panel({height:'400px'});	
				     	 dcsItems1(unitNumber,bmrObject.DCSName2,dcsPanel1,graphPanel1,dcsMLC1,graphMLC1);	
					}
				  	*/		
					//---------------------------------------------------------------------------
					if(bmrObject.FileName!=null && bmrObject.FileName!= "")
					{
					var imgPanel = new sap.ui.commons.Panel({height:'200px'});
					imgPanel.setTitle(new sap.ui.core.Title({
						text : bmrObject.FileName
					}));
					var type = "image/png";	
					var fileService = "/"+schemaPackName+"/xsds/shopfloor/bmrItemDownloadFileService.xsjs?BmrItemName="
							+bmrItemName
							+ "&ReloadCount="
							+ (++ReloadCount);
					if (type == 'image/jpeg' || type == 'image/png') {
						var oImg = new sap.ui.commons.Image({
							src : fileService,
							alt : bmrItemName + "_"
									+ bmrItemName,
							tooltip : 'Picture of Contact',
							height : '350px',
							width : '500px'
						});
						imageCell.removeAllContent();
						imageCell.setColSpan(2);
						imageCell.addContent(oImg);					
						fileLayout.createRow("",imageCell);
						imgPanel.addContent(fileLayout);
						oImg.rerender();
						console.log('image created and placed'+ fileService);
						imageMLC.removeAllContent();
						imageMLC.setColSpan(10);					
						imageMLC.addContent(imgPanel);
						layout.createRow(imageMLC);
						
					}
						else {
						mbox("File Not Found", workInsName,"File was not found,Please try to upload again.");
					}
						console.log("fileDialog setDialogComponents1.");
					//---------------------------------------------------------------------------
					}
					
					if(bmrObject.FileName1!=null && bmrObject.FileName1!= "")
					{
					var imgPanel = new sap.ui.commons.Panel({height:'200px'});
					imgPanel.setTitle(new sap.ui.core.Title({
						text : bmrObject.FileName1
					}));
					var type = "image/png";	
					var fileService = "/"+schemaPackName+"/xsds/shopfloor/bmrItemDownloadFileService1.xsjs?BmrItemName="
							+bmrItemName
							+ "&ReloadCount="
							+ (++ReloadCount);
					if (type == 'image/jpeg' || type == 'image/png') {
						var oImg = new sap.ui.commons.Image({
							src : fileService,
							alt : bmrItemName + "_"
									+ bmrItemName,
							tooltip : 'Picture of Contact',
							height : '350px',
							width : '500px'
						});
						imageCell1.removeAllContent();
						imageCell1.setColSpan(2);
						imageCell1.addContent(oImg);					
						fileLayout1.createRow("",imageCell1);
						imgPanel.addContent(fileLayout1);
						oImg.rerender();
						console.log('image created and placed'+ fileService);
						imageMLC1.removeAllContent();
						imageMLC1.setColSpan(10);					
						imageMLC1.addContent(imgPanel);
						layout.createRow(imageMLC1);					
					}
						else {
						mbox("File Not Found", workInsName,"File was not found,Please try to upload again.");
					}
					console.log("fileDialog setDialogComponents1.");
					//---------------------------------------------------------------------------
					}
			
				
				
				    //---------------------------------------------------------------------------
									
					WEIGHING_PANEL_OBJ = createPanelAndView("Receipes::"+BMR_UNIT_NUMBER, "com.atachi.base.shopfloor.bmrReport.Weighing and Dispensing");
					weighingMLC.removeAllContent();
					weighingMLC.setColSpan(10);
					weighingMLC.addContent(WEIGHING_PANEL_OBJ);
					layout.createRow(weighingMLC);
					
				   //---------------------------------------------------------------------------
				
					
					
					var llcArray=[];
					var llcArray1=[];
					//---------------------------------------------------------------------------
					var LCCArray=[];
					if (bmrObject.LCC1 != null && bmrObject.LCC1 != "")
						LCCArray[LCCArray.length] = bmrObject.LCC1;
					if (bmrObject.LCC2 != null && bmrObject.LCC2 != "")
						LCCArray[LCCArray.length] = bmrObject.LCC2;
					if (bmrObject.LCC3 != null && bmrObject.LCC3 != "")
						LCCArray[LCCArray.length] = bmrObject.LCC3;
					console.log(LCCArray.length);
					if(LCCArray.length>0){
					var llcviewData = {};
					llcviewData.BatchNumber = unitNumber;
					llcviewData.LCCName = LCCArray;
					llcviewData.len  = LCCArray.length;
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
							if(datavalue.length>0){					
								llcArray = datavalue;
								console.log("LLC dATA",datavalue);
							}
							}
					});
				}
				   //---------------------------------------------------------------------------
			
				   
				    //---------------------------------------------------------------------------
					 var YCRArray=[];
					if (bmrObject.YCR1 != null && bmrObject.YCR1 != "")
						YCRArray[YCRArray.length] = bmrObject.YCR1;
					if (bmrObject.YCR2 != null && bmrObject.YCR2 != "")
						YCRArray[YCRArray.length] = bmrObject.YCR2;
					if (bmrObject.YCR3 != null && bmrObject.YCR3 != "")
						YCRArray[YCRArray.length] = bmrObject.YCR3;
					if(YCRArray.length>0){
					var viewData1 = {};
					viewData1.BatchNumber = unitNumber;
					viewData1.YCRName     = YCRArray;
					viewData1.len  = YCRArray.length;
					viewData1.schemaName = schemaPackName;
					viewData1.cdsName = cdsName;
					$.ajax({
					type : "POST",
					url : "/"+schemaPackName+"/xsds/shopfloor/RetrieveYCRBMR.xsjs",
					contentType : "application/json",
					data : JSON.stringify(viewData1),
					dataType : "json",
					beforeSend : function(data) {
						sap.ui.core.BusyIndicator.show(0);
					},
					complete : function(data) {
						sap.ui.core.BusyIndicator.hide();
					},
					success : function(data) {						
						if(data.length>0){					
							llcArray1 = data;
						}
						}
					});
					}
				//---------------------------------------------------------------------------
			
					
				var PDSArray=[];
				if (bmrObject.PDS1 != null && bmrObject.PDS1 != "")
					PDSArray[PDSArray.length]=bmrObject.PDS1;
				if (bmrObject.PDS2 != null && bmrObject.PDS2 != "")
					PDSArray[PDSArray.length]=bmrObject.PDS2;
				if (bmrObject.PDS3 != null && bmrObject.PDS3 != "")
					PDSArray[PDSArray.length]=bmrObject.PDS3;	
				}
				
				if(PDSArray.length>0)
				{
				
				var viewData = {};
				viewData.BatchNumber = unitNumber;
				viewData.PDSName     = PDSArray;
				viewData.len          = PDSArray.length;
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
						//console.log("Hi", data);
						
						var tempProcessStepName = "";
						var tempSetName = "";
						
						if (data.length > 0) {
							tempProcessStepName = data[0].ProcessStep;
							tempSetName = data[0].SetName;
							var setPanel = new sap.ui.commons.Panel({
								height : '200px'
							});
							setPanel.setTitle(new sap.ui.core.Title({
								text : unitNumber + "_" + data[0].SetName
							}));
							var oMatrix = new sap.ui.commons.layout.MatrixLayout({
								layoutFixed : true,
								width : '1070px',
								columns : 7
							});
							oMatrix.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');
							var OperationLabel  =  new sap.ui.commons.Label({
								text : "",
								design : bold,width : '1070px',
							});
					
							
							
							
							
							 // add a CSS class to one button instance

							OperationLabel.addStyleClass('blue'); 
							OperationLabel.setText("*********************************************************************************  Operation::"+data[0].ProcessStep+"---"+"Starts Here"+"***********************************************************************************");
							serverResponseDT.setColSpan(10);
							serverResponseDT.addContent(OperationLabel);
										
															
							layout.createRow(serverResponseDT);						 
							setPanel.addStyleClass("bmrDataOk");
	                      	setPanel.addContent(oMatrix);
							serverResponseDT.setColSpan(10);
							serverResponseDT.addContent(setPanel);							
							for (var i = 0; i < data.length; i++) {
								if (tempProcessStepName == data[i].ProcessStep) {	
									console.log("Coming"+tempProcessStepName);
									console.log("Com:::"+flag1);
									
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
										setPanel.addStyleClass("bmrDataOk");
										var oMatrix = new sap.ui.commons.layout.MatrixLayout({
											layoutFixed : true,
											width : '1070px',
											columns : 7
										});
										oMatrix.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');
	                                 	
										setPanel.addContent(oMatrix);
									    serverResponseDT.setColSpan(10);
										serverResponseDT.addContent(setPanel);
										addDataToLayout(data[i],oMatrix);
										tempSetName = data[i].SetName;
										
									}
									if(flag1)
									{
										
										for(var j=0;j<llcArray.length;j++)
										{
											
											if(llcArray[j].ProcessStep == data[i].ProcessStep)
											{
												console.log("llcArray[j].ProcessStep"+data[i].ProcessStep);
												console.log("llcArray[j].ProcessStep"+llcArray[j].ProcessStep);
												if(flag1){
													var setPanel1 = new sap.ui.commons.Panel({
													height : '200px'
												});
													setPanel1.setTitle(new sap.ui.core.Title({
														text : unitNumber + "_LCC_" +data[i].ProcessStep
													}));
											
												var oMatrix1 = new sap.ui.commons.layout.MatrixLayout({
													layoutFixed : true,
													width : '1070px',
													columns : 7
												});
												oMatrix1.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');
				                             	
												setPanel1.addContent(oMatrix1);
												serverResponseDT.setColSpan(10);
												serverResponseDT.addContent(setPanel1);
												
												setPanel1.addStyleClass("bmrDataNotOk");
												}
												addLLCDataToLayout(llcArray[j],oMatrix1);
												console.log("sample111",llcArray[j].ProcessStep);
												console.log("sample112",data[i].ProcessStep);
												}
												
												console.log("llcArray[j].ProcessStep"+data[i].ProcessStep);
												console.log("llcArray[j].ProcessStep"+llcArray[j].ProcessStep);
											
										
										}
									}									
									if(flag2)
									{
										//console.log("1 faga",flag2);
										for(var j=0;j<llcArray1.length;j++)
										{
											
											if(llcArray1[j].ProcessStep == data[i].ProcessStep)
											{
												console.log("before",flag2);
												if(flag2){
													console.log("inside",flag2);
													var setPanel2 = new sap.ui.commons.Panel({
													height : '200px'
												});
													setPanel2.setTitle(new sap.ui.core.Title({
														text : unitNumber + "_YCR_" +data[i].ProcessStep
													}));
											
												var oMatrix2 = new sap.ui.commons.layout.MatrixLayout({
													layoutFixed : true,
													width : '1070px',
													columns : 7
												});
												oMatrix2.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');
				                             	setPanel2.addContent(oMatrix2);
												serverResponseDT.setColSpan(10);
												serverResponseDT.addContent(setPanel2);

												setPanel2.addStyleClass("bmrDataNotOk");
												}
												console.log("outside",flag2);
												addYCCDataToLayout(llcArray1[j],oMatrix2);
												//addLLCDataToLayout(llcArray1[j],oMatrix2);
												console.log("sam1",llcArray1[j].ProcessStep);
												console.log("s12",data[i].ProcessStep);
												}
												
																						
											
										}
									}
								   
								} else {
									console.log("Come:::"+flag1);
									var OperationLabel  =  new sap.ui.commons.Label({
										text : "",
										design : bold,width : '1070px'
									});
									OperationLabel.addStyleClass('blue'); 
									OperationLabel.setText("*****************************************************************************  Operation::"+data[i].ProcessStep+"---"+"Starts Here"+"*******************************************************************************");
									//OperationLabel.removeStyleClass("bmrDataOk");
									///OperationLabel.addStyleClass("bmrDataOk");
									serverResponseDT.setColSpan(10);
									serverResponseDT.addContent(OperationLabel);
									layout.createRow(serverResponseDT);
									
									if(flag1)
									{	
										var setPanel2 = new sap.ui.commons.Panel({
											height : '200px'
										});
									
										var oMatrix2 = new sap.ui.commons.layout.MatrixLayout({
											layoutFixed : true,
											width : '1070px',
											columns : 7
										});
										oMatrix2.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');
		                             	
										setPanel2.addContent(oMatrix2);
										serverResponseDT.setColSpan(10);
										serverResponseDT.addContent(setPanel2);
										
										setPanel2.addStyleClass("bmrDataNotOk");
										for(var j=0;j<llcArray.length;j++)
										{
											setPanel2.setTitle(new sap.ui.core.Title({
												text : unitNumber + "_LCC_" +llcArray[j].ProcessStep
											}));
											if(llcArray[j].ProcessStep = data[i].ProcessStep)
											{
												addLLCDataToLayout(llcArray[j],oMatrix2);
												console.log("1",llcArray[j].ProcessStep);
												console.log("2",data[i].ProcessStep);
												flag1 =false;
											}
											else{
												flag1 =true;	
												console.log("3",llcArray[j].ProcessStep);
												console.log("4",data[i].ProcessStep);
											}
										}
										
										
										
									}								
									if(flag2)
									{
										console.log("nex",flag2);
									var setPanel3 = new sap.ui.commons.Panel({
										height : '200px'
									});
								
									var oMatrix3 = new sap.ui.commons.layout.MatrixLayout({
										layoutFixed : true,
										width : '1070px',
										columns : 7
									});
									oMatrix3.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');
	                             	
									setPanel3.addContent(oMatrix3);
									serverResponseDT.setColSpan(10);
									serverResponseDT.addContent(setPanel3);
									setPanel3.addStyleClass("bmrDataNotOk");
									for(var k=0;k<llcArray1.length;k++)
									{
										setPanel3.setTitle(new sap.ui.core.Title({
											text : unitNumber + "_YCR_" +llcArray1[k].ProcessStep
										}));
										if(llcArray1[k].ProcessStep = data[i].ProcessStep)
										{
											console.log("nex porce",flag2);
											addYCCDataToLayout(llcArray1[k],oMatrix3);
											console.log("1",llcArray1[k].ProcessStep);
											console.log("2",data[i].ProcessStep);
											//flag2 =false;
										}
										else{
											flag2 =true;
											console.log("nex porce",flag2);
											console.log("3",llcArray1[k].ProcessStep);
											console.log("4",data[i].ProcessStep);
										}
									}
									}
									
									flag = true;
									
									var setPanel = new sap.ui.commons.Panel({
										height : '200px'
									});
									setPanel.setTitle(new sap.ui.core.Title({
										text : unitNumber + "_" + data[i].SetName
									}));
									setPanel.addStyleClass("bmrDataOk");;
									var oMatrix = new sap.ui.commons.layout.MatrixLayout({
										layoutFixed : true,
										width : '1070px',
										columns : 7
									});
									oMatrix.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');

								    //	var bold = sap.ui.commons.LabelDesign.Bold;

									
								
									
									setPanel.addContent(oMatrix);
									//operationPanel.addContent(setPanel);
									serverResponseDT.setColSpan(10);
									serverResponseDT.addContent(setPanel);
									addDataToLayout(data[i],oMatrix);
									
									tempProcessStepName = data[i].ProcessStep;
									tempSetName = data[i].SetName;
									
									
								}

							}
						
						} else {
							mbox("INFO", "Process Data Set Not Available", "There is no data available for this batch number " + unitNumberTF.getValue());
						}
						layout.createRow(serverResponseDT);
						/*serverResponseDT.setColSpan(10);
						serverResponseDT.addContent("*****************************************************************************  Operation::"+data[i].ProcessStep+"---"+"Ends Here"+"*******************************************************************************");
					*/}
				});
		}
				
				
				if (bmrObject.DCSName1 != null && bmrObject.DCSName1 != "")
				{
					DcsName1 = bmrObject.DCSName1;
					DCS_PANEL_OBJ1 = createPanelAndView("Data Collection Set For::"+bmrObject.DCSName1, "com.atachi.base.shopfloor.bmrReport.Data_Collection");
					dcsMLC.removeAllContent();
					dcsMLC.setColSpan(10);
					dcsMLC.addContent(DCS_PANEL_OBJ1);
					
					DCS_GRAPH_PANEL_OBJ1 = createPanelAndView("DCS Graph For::"+bmrObject.DCSName2, "com.atachi.base.shopfloor.bmrReport.BmrGraph");
					graphMLC.removeAllContent();
					graphMLC.setColSpan(10);
					graphMLC.addContent(DCS_GRAPH_PANEL_OBJ1);
					
					layout.createRow(dcsMLC);
					layout.createRow(graphMLC);
				}	
				if (bmrObject.DCSName2 != null && bmrObject.DCSName2 != "")
				{
					DcsName2 = bmrObject.DCSName2;
					DCS_PANEL_OBJ2 = createPanelAndView("Data Collection Set For::"+bmrObject.DCSName2, "com.atachi.base.shopfloor.bmrReport.Data_Collection1");
					dcsMLC1.removeAllContent();
					dcsMLC1.setColSpan(10);
					dcsMLC1.addContent(DCS_PANEL_OBJ2);
					
					
					DCS_GRAPH_PANEL_OBJ2 = createPanelAndView("DCS Graph For::"+bmrObject.DCSName2, "com.atachi.base.shopfloor.bmrReport.BmrGraph1");
					graphMLC1.removeAllContent();
					graphMLC1.setColSpan(10);
					graphMLC1.addContent(DCS_GRAPH_PANEL_OBJ2);
					
					layout.createRow(dcsMLC1);
					layout.createRow(graphMLC1);
										
				}
				
				
					
				DEVIATION_PANEL_OBJ = createPanelAndView("Data Collection Set For::"+BMR_UNIT_NUMBER, "com.atachi.base.shopfloor.bmrReport.Deviation");
				deviationMLC.removeAllContent();
				deviationMLC.setColSpan(10);
				deviationMLC.addContent(DEVIATION_PANEL_OBJ);
				layout.createRow(deviationMLC);
				
				
				
				
			
		}

		
	
		
		function roundUsing(func, number, prec) {
		    var tempnumber = number * Math.pow(10, prec);
		    tempnumber = func(tempnumber);
		    return tempnumber / Math.pow(10, prec);
		}
		function addYCCDataToLayout(data,layout)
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

				if (flag2) {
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
					flag2 = false;
				}

				
				var keysplit= data.Key.split("__");
				
				
				var keyLabel = new sap.ui.commons.Label({
					text : keysplit[0]+"           "+keysplit[1]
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
		
		
		function addLLCDataToLayout(data,layout)
		{
			console.log("ok LCC"+flag1,data);
			if(flag1){
				serverResponseDT.setColSpan(6);
				//serverResponseDT.addContent(setPanel);
				layout.createRow(new sap.ui.commons.Label({
					text : "",
					design : bold
				}),new sap.ui.commons.Label({
					text : "StartTime:",
					design : bold
				}),new sap.ui.commons.Label({
					text : data.StartTimeStamp
					
				}), new sap.ui.commons.Label({
					text : "FinishTime:",
					design : bold
				}),new sap.ui.commons.Label({
					text : data.FinishTimeStamp
					
				}));
				
				layout.createRow(new sap.ui.commons.Label({
					text : "",
					design : bold
				}),new sap.ui.commons.Label({
					text : "DoneBy",
					design : bold
				}), new sap.ui.commons.Label({
					text : data.CreatedBy
				}), new sap.ui.commons.Label({
					text : "CheckedBy",
					design : bold
				}), new sap.ui.commons.Label({
					text : data.CheckedBy,
					
				}), new sap.ui.commons.Label({
					text : "Date",
					design : bold
				})
				, new sap.ui.commons.Label({
					text : data.CreatedTimeStamp,
					
				}));
			
				
				layout.createRow(new sap.ui.commons.Label({
					text : "Parameter",
					design : bold
				}), new sap.ui.commons.Label({
					text : "EquipmentID",
					design : bold
				}), new sap.ui.commons.Label({
					text : "Observations",
					design : bold
				}), new sap.ui.commons.Label({
					text : "Capacity",
					design : bold
				}), new sap.ui.commons.Label({
					text : "Area",
					design : bold
				}), new sap.ui.commons.Label({
					text : "Remarks,if any",
					design : bold
				}));
				
					
			flag1=false;
			}
			//unitDataTable.bindRows("/user");
										
			//unitDataTable	

			var keyLabel = new sap.ui.commons.Label({
				text : data.Parameter
			});
			keyLabel.setDesign(sap.ui.commons.LabelDesign.Bold);

			var valueLabel = new sap.ui.commons.Label({
				text :data.EquipmentID
			});
		
			var finishTimeLabel = new sap.ui.commons.Label({
				text : data.Observations
			});
			var donebyLabel = new sap.ui.commons.Label({
				text : data.Capacity
			});
			var checkedbyLabel = new sap.ui.commons.Label({
				text : data.Area
			});
			var dateLabel = new sap.ui.commons.Label({
				text : data.Remarks
			});
			layout.createRow(keyLabel, valueLabel, finishTimeLabel, donebyLabel, checkedbyLabel, dateLabel);
			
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