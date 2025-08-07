

var BMR_UNIT_NUMBER = null;
var DcsName1        = null;
var DcsName2        = null;
var OperationValue  = null;
var RECIPE_PENAL_OBJ = null;
var Weighing_PENAL_OBJ = null;
var DCSValue           = null;
var workInstructionAllObjects=[];
var dcsTemp=[];

var printTempData=null;
var Quantity=null;
var printOperations={};
var deviationAllObject=[];
var operationPrintObject=[];
var dcsAllObject=[];
var ABBREVIATION_PANEL_OBJ  =null;
var RECIPES_PANEL_OBJ       =null;
var WEIGHING_PANEL_OBJ      =null;
var bold = sap.ui.commons.LabelDesign.Bold;

ValidationRegex = {
		ATA_201_ALPHA_NUMERIC:/^[a-z0-9._ ]*$/i,
		ATA_202_NUMERIC:/^[0-9 ]*$/,
		ATA_203_ALPHABETS:/^[a-z ]*$/i,
		ATA_204_EMAIL:/^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i,
		ATA_205_FLOAT: /(\d{1,2}\.(?=\d{1,2}))/,
		ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION : /^(?=.*[A-Z0-9])[\w.,?!"'\/$ ]+$/i,
		ATA_207_PLUS_SYMBOL_WITH_NUMBER : /^\+?[0-9 ]*$/,	 
};

	sap.ui.jsview("com.atachi.base.shopfloor.HtmltoPdf", {
		getControllerName : function() {
			return "com.atachi.base.shopfloor.HtmltoPdf";
		},
	
	createContent : function(oController) {
		
		var flag1 = true;
		var flag2 = true;
		var flag   = true;
		
		var bmrItemName  = null;
		var layout = null;
		var unitNumberLabel = null;
		var unitNumberTF = null;
		var serverResponse = null;
		var wiArr =null;
		var batchManufacturingRecord=null;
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
		
	
		var fileLayout = new sap.ui.commons.layout.MatrixLayout();
		var imageCell = new sap.ui.commons.layout.MatrixLayoutCell();		
		var fileLayout1 = new sap.ui.commons.layout.MatrixLayout();
		var imageCell1 = new sap.ui.commons.layout.MatrixLayoutCell();
		
		serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
		serverResponseDT1 = new sap.ui.commons.layout.MatrixLayoutCell();
		recipesMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		weighingMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		dcsMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		imageMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		imageMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
		abbreviationMLC = new sap.ui.commons.layout.MatrixLayoutCell();		
		deviationMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		var bmrObject = [];
		var bmrObject1 = null;
		var bmrRequest = {};
		bmrRequest.EntityName = "BmrItem";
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
			async : false,
			beforeSend : function(data) {
				sap.ui.core.BusyIndicator.show(0);
			},
			complete : function(data) {
				sap.ui.core.BusyIndicator.hide();
			},
			success : function(data) {
				if (data.length > 0) {					
					bmrObject = data;
					bmrObject1 = data[0];
					if (bmrObject1 != null) {
						var wiPanel = new sap.ui.commons.Panel();
						wiPanel.setTitle(new sap.ui.core.Title({
							text : "Work Instructions"
						}));						
						bmrItemName   = bmrObject1.BmrItemName;
						console.log("bmrItemName",bmrItemName);
						 wiArr = [];
						if (bmrObject1.WorkInstructionName1 != null && bmrObject1.WorkInstructionName1 != "")
							wiArr[wiArr.length] = bmrObject1.WorkInstructionName1;
						if (bmrObject1.WorkInstructionName2 != null && bmrObject1.WorkInstructionName2 != "")
							wiArr[wiArr.length] = bmrObject1.WorkInstructionName2;
						
						
											} else {
						mbox("INFO", "BMR Configuration Not Available", "Configure BMR Items in Designer Tab");
					}
				}

			}
		});
		
		
		function onChangeUnitNumber(unitNumber) 
		{
			
			
		    serverResponseDT.removeAllContent();
		    
		    
		    var headerPanel = new sap.ui.commons.Panel({
				height : '150px'
			});
			
			headerPanel.setTitle(new sap.ui.core.Title({
				text : "BATCH MANUFACTURING RECORD"
			}));
			headerPanel.setShowCollapseIcon(false);
			headerPanel.addStyleClass("bmrDataOk");;
			var oheaderMatrix = new sap.ui.commons.layout.MatrixLayout({
				layoutFixed : true,
				width : '1000px',
				columns : 4
			});
			oheaderMatrix.setWidths('100px', '250px', '100px', '250px');
			
		    var oMapData = {};
		    oMapData.EntityName = "Unit";
		    oMapData.Condition = [ {
				ColumnName : "UnitNumber",
				Value : unitNumber
			} ];
		    oMapData.Projection ={PartKey:{PartName:true,PartDescription:true,UOM:true,ExpirationDate:true}};
		    oMapData.schemaName = schemaPackName;
		    oMapData.cdsName = cdsName;
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",

				contentType : "application/json",
				data : JSON.stringify(oMapData),
				dataType : "json",
				async : false,
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
				},
				complete : function(data) {
					sap.ui.core.BusyIndicator.hide();
				},
				success : function(data) {
                    console.log("Production",data[0]);
                    batchManufacturingRecord=data;
					oheaderMatrix.createRow(new sap.ui.commons.Label({
						text : "Product Name::",
						design : bold
					}), new sap.ui.commons.Label({
						text : data[0].PartKey.PartName,
						design : bold
					}), new sap.ui.commons.Label({
						text : "Strength::",
						design : bold
					}), new sap.ui.commons.Label({
						text : "",
						design : bold
					}));
					
					oheaderMatrix.createRow(new sap.ui.commons.Label({
						text   : "BMR NO::",
						design : bold
					}), new sap.ui.commons.Label({
						text : bmrItemName,
						design : bold
					}), new sap.ui.commons.Label({
						text : "Batch Size in KG::",
						design : bold
					}), new sap.ui.commons.Label({
						text : "" ,
						design : bold
					}));
					
					oheaderMatrix.createRow(new sap.ui.commons.Label({
						text : "Product Code::",
						design : bold
					}), new sap.ui.commons.Label({
						text : data[0].PartKey.PartDescription,
						design : bold
					}), new sap.ui.commons.Label({
						text : "Batch Size in Unit::",
						design : bold
					}), new sap.ui.commons.Label({
						text : data[0].PartKey.UOM,
						design : bold
					}));
					
					
					oheaderMatrix.createRow(new sap.ui.commons.Label({
						text : "Shelf Life::",
						design : bold
					}), new sap.ui.commons.Label({
						text : data[0].PartKey.ExpirationDate,
						design : bold
					}), new sap.ui.commons.Label({
						text : "Batch No::",
						design : bold
					}), new sap.ui.commons.Label({
						text :  unitNumber,
						design : bold
					}));
					
					
					var PanelMLC = new sap.ui.commons.layout.MatrixLayoutCell();
					PanelMLC.setColSpan(10);
					headerPanel.addContent(oheaderMatrix);
					//oheaderMatrix.setColSpan(10);
					PanelMLC.addContent(headerPanel);
		            layout.createRow(PanelMLC);
		            

				},
			});

		    
			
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
							
							/*serverResponseDT.setColSpan(10);
							serverResponseDT.addContent(wiPanel);*/
							
							layout.createRow(wiPanelMLC);
							
							
							//Work Instruction Printobject
								
								var printWorkInstructions={};
								printWorkInstructions.panelTitle=data[wiIndex].WorkInstructionName;
								printWorkInstructions.freeTextData=data[wiIndex].FreeTextArea;
								workInstructionAllObjects[workInstructionAllObjects.length]=printWorkInstructions;
						}
					}

				},
			});

			    BMR_UNIT_NUMBER = unitNumber;
				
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
			
                 console.log("bmrObject1.FileName",bmrObject1.FileName1+bmrObject1.FileName);
				 //---------------------------------------------------------------------------
				if(bmrObject1.FileName!=null && bmrObject1.FileName!= "" && bmrObject1.FileName!=NaN)
				{
				var imgPanel = new sap.ui.commons.Panel({height:'500px'});
				imgPanel.setTitle(new sap.ui.core.Title({
					text : bmrObject1.FileName
				}));
				var type = "image/png";	
				var fileService = "/"+schemaPackName+"/xsds/shopfloor/bmrItemDownloadFileService.xsjs?BmrItemName="
						+bmrItemName
						+ "&ReloadCount="
						+ (++ReloadCount);
				if (type == 'image/jpeg' || type == 'image/png') {
					var oImg = new sap.ui.commons.Image("image1",{
						src : fileService,
						alt : bmrItemName + "_"
								+ bmrItemName,
						tooltip : 'Picture of Contact',
						height : '400px',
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
				}
				 //---------------------------------------------------------------------------

				 //---------------------------------------------------------------------------
				if(bmrObject1.FileName1!=null && bmrObject1.FileName1!= ""&& bmrObject1.FileName1!=NaN)
				{
				var imgPanel = new sap.ui.commons.Panel({height:'500px'});
				imgPanel.setTitle(new sap.ui.core.Title({
					text : bmrObject1.FileName1
				}));
				var type = "image/png";	
				var fileService = "/"+schemaPackName+"/xsds/shopfloor/bmrItemDownloadFileService1.xsjs?BmrItemName="
						+bmrItemName
						+ "&ReloadCount="
						+ (++ReloadCount);
				if (type == 'image/jpeg' || type == 'image/png') {
					var oImg = new sap.ui.commons.Image("image2",{
						src : fileService,
						alt : bmrItemName + "_"
								+ bmrItemName,
						tooltip : 'Picture of Contact',
						height : '400px',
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
				}	
				
			    //---------------------------------------------------------------------------
				WEIGHING_PANEL_OBJ = createPanelAndView("Weighing and Dispensing::"+unitNumber, "com.atachi.base.shopfloor.bmrReport.Weighing and Dispensing");
				weighingMLC.removeAllContent();
				WEIGHING_PANEL_OBJ.setHeight("200px");
				weighingMLC.setColSpan(10);
				weighingMLC.addContent(WEIGHING_PANEL_OBJ);
				layout.createRow(weighingMLC);
			   //---------------------------------------------------------------------------
				 //---------------------------------------------------------------------------
				if (bmrObject != null) 
				{					
				   for(var index=0;index<bmrObject.length;index++)
				    {
					   printOperations={};
						printOperations.operationName=bmrObject[index].OperationName;
					
					   console.log("File1",bmrObject.FileName);
					   console.log("File2",bmrObject.FileName1);
						var OperationLabel  =  new sap.ui.commons.Label({
							text : "",
							design : bold,width : '1070px',
						});				
						OperationLabel.addStyleClass('blue'); 
						OperationLabel.setText("*********************************************************************************  Operation::"+bmrObject[index].OperationName+"---"+"Starts Here"+"***********************************************************************************");
						serverResponseDT.setColSpan(10);
						serverResponseDT.addContent(OperationLabel);
											
						OperationValue = bmrObject[index].OperationName;
						console.log("OperationValue",OperationValue);
						
						layout.createRow(serverResponseDT);	
						// this view is use to get history of Deviation Log.
						
									
						
						if (bmrObject[index].DCSName1 != null && bmrObject[index].DCSName1 != "")
						{
							var checkdcsName="dcs1"	
							printOperations.dcsName1=bmrObject[index].DCSName1;
							DcsName1 = bmrObject[index].DCSName1;
						    dataCollectionSet(DcsName1,OperationValue,checkdcsName);
							deviationCalls(DcsName1,OperationValue,checkdcsName);
							
							/*for(var i=0;i<dcsAllObject.length;i++){
								printOperations.checkName="dcs1";
								printOperations.Name=dcsAllObject[i].Name;
								printOperations.Rows=dcsAllObject[i].Rows;
								printOperations.Column=dcsAllObject[i].Column;
								
							}*/
							
						}	
						if(bmrObject[index].DCSName2 != null && bmrObject[index].DCSName2 != "")
						{	
						
							printOperations.dcsName2=bmrObject[index].DCSName2;
							var checkdcsName="dcs2"	
							DcsName2 = bmrObject[index].DCSName2;
						    dataCollectionSet(DcsName2,OperationValue,checkdcsName);
							deviationCalls(DcsName2,OperationValue,checkdcsName);
							
						}
				
					//---------------------------------------------------------------------------
					var LCCArray=[];
					if (bmrObject[index].LCC1 != null && bmrObject[index].LCC1 != "")
						LCCArray[LCCArray.length] = bmrObject[index].LCC1;
					if (bmrObject[index].LCC2 != null && bmrObject[index].LCC2 != "")
						LCCArray[LCCArray.length] = bmrObject[index].LCC2;
					if (bmrObject[index].LCC3 != null && bmrObject[index].LCC3 != "")
						LCCArray[LCCArray.length] = bmrObject[index].LCC3;
					if(LCCArray.length>0)
					{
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
								var tempLccName ="";
								flag1 = true;
							
							
								
							
								//printOperations.tempLccName=datavalue[0].LccName;
								printOperations.data=datavalue;
								//operationPrintObject[operationPrintObject.length]+=printOperations;
								
							
								//lccPrintData=datavalue;
								if(datavalue.length>0)
								{
									tempLccName = datavalue[0].LccName;
									var lccPanel = new sap.ui.commons.Panel({
										height : '200px'
									});
									lccPanel.setTitle(new sap.ui.core.Title({
										text : unitNumber + "_LCC_" + datavalue[0].LccName
									}));
									var olccMatrix = new sap.ui.commons.layout.MatrixLayout({
										layoutFixed : true,
										width : '1070px',
										columns : 7
									});
									olccMatrix.setWidths('250px', '100px', '160px', '160px', '100px', '100px', '160px');
									lccPanel.addStyleClass("bmrDataNotOk");
									lccPanel.addContent(olccMatrix);
									serverResponseDT.setColSpan(10);
									serverResponseDT.addContent(lccPanel);	
									for (var i = 0; i < datavalue.length; i++) 
									{
										if (tempLccName == datavalue[i].LccName) 
										{
											addLLCDataToLayout(datavalue[i],olccMatrix);	
											
										}else
										{
											flag1 = true;									
											var setPanel = new sap.ui.commons.Panel({
												height : '200px'
											});
											setPanel.setTitle(new sap.ui.core.Title({
												text : unitNumber +"_LCC_" + datavalue[i].LccName
											}));
											setPanel.addStyleClass("bmrDataNotOk");;
											var oMatrix = new sap.ui.commons.layout.MatrixLayout({
												layoutFixed : true,
												width : '1070px',
												columns : 7
											});
											oMatrix.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');
											setPanel.addContent(oMatrix);
											serverResponseDT.setColSpan(10);
											serverResponseDT.addContent(setPanel);
											addLLCDataToLayout(datavalue[i],oMatrix);									
											tempLccName = datavalue[i].LccName;
										
										}
										
									}
										
									    
								}
								
								}
							});
					}
					
					
					
					
					
					
				
				   //---------------------------------------------------------------------------
			
				   
				    //---------------------------------------------------------------------------
					 var YCRArray=[];
					 if (bmrObject[index].YCR1 != null && bmrObject[index].YCR1 != "")
						YCRArray[YCRArray.length] = bmrObject[index].YCR1;
					if (bmrObject[index].YCR2 != null && bmrObject[index].YCR2 != "")
						YCRArray[YCRArray.length] = bmrObject[index].YCR2;
					if (bmrObject[index].YCR3 != null && bmrObject[index].YCR3 != "")
						YCRArray[YCRArray.length] = bmrObject[index].YCR3;
					console.log("YCRARRAY",YCRArray);
					if(YCRArray.length>0){
					var viewData1 = {};
					viewData1.BatchNumber = unitNumber;
					viewData1.YCRName     = YCRArray;
					viewData1.len         = YCRArray.length;
					viewData1.schemaName = schemaPackName;
					viewData1.cdsName = cdsName;
					$.ajax({
					type : "POST",
					url : "/"+schemaPackName+"/xsds/shopfloor/RetrieveYCRBMR.xsjs",
					contentType : "application/json",
					data : JSON.stringify(viewData1),
					dataType : "json",async: false,
					beforeSend : function(data) 
					{
						sap.ui.core.BusyIndicator.show(0);
					},
					complete : function(data) {
						sap.ui.core.BusyIndicator.hide();
					},
					success : function(data) {	
						tempYcrName = "";
						tempSetName = "";
						flag2 = true;
						
					//	var printOperations={};
						//printOperations.tempLccName=datavalue[0].LccName;
						printOperations.ycrData=data;
						//operationPrintObject[operationPrintObject.length]+=printOperations;
						
						if(data.length>0)
						{
							
							tempYcrName = data[0].YcrName;
							tempSetName = data[0].SetName;
							var setPanel = new sap.ui.commons.Panel({
								height : '200px'
							});
							setPanel.setTitle(new sap.ui.core.Title({
								text : unitNumber + "_YCR_" + data[0].YcrName+"/"+data[0].SetName
							}));
							var oMatrix = new sap.ui.commons.layout.MatrixLayout({
								layoutFixed : true,
								width : '1070px',
								columns : 7
							});
							oMatrix.setWidths('250px', '100px', '160px', '160px', '100px', '100px', '160px');
							setPanel.addStyleClass("bmrData");
	                      	setPanel.addContent(oMatrix);
							serverResponseDT.setColSpan(10);
							serverResponseDT.addContent(setPanel);
							
							for (var i = 0; i < data.length; i++) 
							{
								if (tempYcrName == data[i].YcrName) 
								{
									if (tempSetName == data[i].SetName) {
										addYCCDataToLayout(data[i],oMatrix);											
									} else 
									{
										flag2 = true;
										var setPanel = new sap.ui.commons.Panel({
											height : '200px'
										});
										setPanel.setTitle(new sap.ui.core.Title({
											text : unitNumber + "_YCR_" + data[i].YcrName+"/"+data[i].SetName
										}));
										setPanel.addStyleClass("bmrData");
										var oMatrix = new sap.ui.commons.layout.MatrixLayout({
											layoutFixed : true,
											width : '1070px',
											columns : 7
										});
										oMatrix.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');
	                                 	
										setPanel.addContent(oMatrix);
									    serverResponseDT.setColSpan(10);
										serverResponseDT.addContent(setPanel);
										addYCCDataToLayout(data[i],oMatrix);
										tempSetName = data[i].SetName;										
									}	
								}else
								{
									flag2 = true;									
									var setPanel = new sap.ui.commons.Panel({
										height : '200px'
									});
									setPanel.setTitle(new sap.ui.core.Title({
										text : unitNumber +"_YCR_" + data[i].YcrName+"/"+data[i].SetName
									}));
									setPanel.addStyleClass("bmrData");;
									var oMatrix = new sap.ui.commons.layout.MatrixLayout({
										layoutFixed : true,
										width : '1070px',
										columns : 7
									});
									oMatrix.setWidths('250px', '100px', '160px', '160px', '100px', '100px', '160px');
									setPanel.addContent(oMatrix);
									serverResponseDT.setColSpan(10);
									serverResponseDT.addContent(setPanel);
									addYCCDataToLayout(data[i],oMatrix);									
									tempYcrName = data[i].YcrName;;
									tempSetName = data[i].SetName;
								}
								
							}
						
						
							
							
						}
						
						}
					});
					}
				//---------------------------------------------------------------------------			
					
				var PDSArray=[];
				if (bmrObject[index].PDS1 != null && bmrObject[index].PDS1 != "")
					PDSArray[PDSArray.length]=bmrObject[index].PDS1;
				if (bmrObject[index].PDS2 != null && bmrObject[index].PDS2 != "")
					PDSArray[PDSArray.length]=bmrObject[index].PDS2;
				if (bmrObject[index].PDS3 != null && bmrObject[index].PDS3 != "")
					PDSArray[PDSArray.length]=bmrObject[index].PDS3;
				if(PDSArray.length>0)
				{
				
				var viewData = {};
				viewData.BatchNumber  = unitNumber;
				viewData.PDSName      = PDSArray;
				viewData.len          = PDSArray.length;
				viewData1.schemaName = schemaPackName;
				viewData1.cdsName = cdsName;
				$.ajax({
					type : "POST",
					url : "/"+schemaPackName+"/xsds/shopfloor/RetrieveProcessSetBMR.xsjs",
					contentType : "application/json",
					data : JSON.stringify(viewData),
					dataType : "json", async: false,
					beforeSend : function(data) {
						sap.ui.core.BusyIndicator.show(0);
					},
					complete : function(data) {
						sap.ui.core.BusyIndicator.hide();
					},
					success : function(data) {						
						var tempPdsName = "";
						var tempSetName = "";
						flag = true;
						printOperations.pdsData=data;
						
						if (data.length > 0) 
						{
														
							tempPdsName = data[0].PdsName;
							tempSetName = data[0].SetName;
							var setPanel = new sap.ui.commons.Panel({
								height : '200px'
							});
							setPanel.setTitle(new sap.ui.core.Title({
								text : unitNumber + "_PDS_" + data[0].PdsName+"/"+data[0].SetName
							}));
							var oMatrix = new sap.ui.commons.layout.MatrixLayout({
								layoutFixed : true,
								width : '1070px',
								columns : 7
							});
							oMatrix.setWidths('250px', '100px', '160px', '160px', '100px', '100px', '160px');
							setPanel.addStyleClass("bmrDataOk");
	                      	setPanel.addContent(oMatrix);
							serverResponseDT.setColSpan(10);
							serverResponseDT.addContent(setPanel);							
							for (var i = 0; i < data.length; i++) 
							{
								if (tempPdsName == data[i].PdsName) 
								{
									if (tempSetName == data[i].SetName) {
										addDataToLayout(data[i],oMatrix);											
									} else 
									{
										flag = true;
										var setPanel = new sap.ui.commons.Panel({
											height : '200px'
										});
										setPanel.setTitle(new sap.ui.core.Title({
											text : unitNumber + "_PDS_" + data[i].PdsName+"/"+data[i].SetName
										}));
										setPanel.addStyleClass("bmrDataOk");
										var oMatrix = new sap.ui.commons.layout.MatrixLayout({
											layoutFixed : true,
											width : '1070px',
											columns : 7
										});
										oMatrix.setWidths('250px', '100px', '160px', '160px', '100px', '100px', '160px');
	                                 	
										setPanel.addContent(oMatrix);
									    serverResponseDT.setColSpan(10);
										serverResponseDT.addContent(setPanel);
										addDataToLayout(data[i],oMatrix);
										tempSetName = data[i].SetName;										
									}	
								}else
								{
									flag = true;									
									var setPanel = new sap.ui.commons.Panel({
										height : '200px'
									});
									setPanel.setTitle(new sap.ui.core.Title({
										text : unitNumber +"_PDS_" + data[i].PdsName+"/"+data[i].SetName
									}));
									setPanel.addStyleClass("bmrDataOk");;
									var oMatrix = new sap.ui.commons.layout.MatrixLayout({
										layoutFixed : true,
										width : '1070px',
										columns : 7
									});
									oMatrix.setWidths('250px', '100px', '160px', '160px', '100px', '100px', '160px');
									setPanel.addContent(oMatrix);
									serverResponseDT.setColSpan(10);
									serverResponseDT.addContent(setPanel);
									addDataToLayout(data[i],oMatrix);									
									tempPdsName = data[i].PdsName;;
									tempSetName = data[i].SetName;
								}
								
							}
						
						} else {
							mbox("INFO", "Process Data Set Not Available", "There is no data available for this batch number " + unitNumberTF.getValue());
						}
						//layout.createRow(serverResponseDT);
						
					}
				});
		}
				
				operationPrintObject[operationPrintObject.length]=printOperations;
				}
		}
			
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
					width : "100px",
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
			if(flag1){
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
				width : "100px",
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
		
		

		
		
		
		function deviationCalls(dcsName,OperationValue,checkdcsName)
		{

			var DeviationCols = {
					"cols" : [ {
						"ColumnName" : "Unit Number",
						"BindingAttribute" : "UnitObj/UnitNumber"
					}, {
						"ColumnName" : "DCS Source",
						"BindingAttribute" : "DataSource"
					}, {
						"ColumnName" : "DCS Source Name",
						"BindingAttribute" : "DataSourceName"
					}, {
						"ColumnName" : "OpenedAt",
						"BindingAttribute" : "OpenedAt"
					}, {
						"ColumnName" : "OpenedBy",
						"BindingAttribute" : "OpenedContextObj/EmployeeName"
					},{
						"ColumnName" : "ClosedAt",
						"BindingAttribute" : "ClosedAt"
					}, {
						"ColumnName" : "ClosedBy",
						"BindingAttribute" : "ClosedContextObj/EmployeeName"
					}, {
						"ColumnName" : "Deviation Status",
						"BindingAttribute" : "Status"
					},

					]
				};
				 var viewData = {};
				 viewData.EntityName  = "Deviation";
				 viewData.Match       = {DataSourceName:dcsName,OperationName:OperationValue};
				 viewData.Projection = {
					OpenedAt : true,
					SequenceId:true,
					NotifiedTo : true,
					Notification : true,
					NotificationSent : true,
					Status : true,
					UnitObj : {
						UnitNumber : true
					},
					DataSource : true,
					DataSourceName:true,
					ClosedAt : true,
					OpenedContextObj : {
						EmployeeName : true
					},
					ClosedContextObj : {
						EmployeeName : true
					}

				};
				viewData.OrderBy = [ {
					ColumnName : "Status",
					Desc : true
				} ];
				viewData.schemaName = schemaPackName;
				viewData.cdsName = cdsName;
				$.ajax({
					type : "POST",
					url : "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
					contentType : "application/json",
					data : JSON.stringify(viewData),
					dataType : "json",
					beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
						if(data.length>0){
						var DeviationTable = new sap.ui.table.DataTable(

									{
										width : '1060px',
										selectionMode : sap.ui.table.SelectionMode.Single,
										editable : true,
									});
									DeviationTable.setVisibleRowCount(5);
						var DeviationModel = new sap.ui.model.json.JSONModel();
						DeviationModel.setData({
							DeviationRows : data,
							DeviationCols : DeviationCols
						});
						
						var printDeviations={};
						printDeviations.DeviationCols=DeviationCols;
						printDeviations.DeviationRows=data;
						printDeviations.CheckDeviation=checkdcsName;
						printDeviations.DeviationOperationValue=OperationValue;
						printDeviations.DeviationName=dcsName;
						deviationAllObject[deviationAllObject.length]=printDeviations;
						
						
						
						
						DeviationTable.setModel(DeviationModel);
						DeviationTable.bindAggregation("columns", "/DeviationCols/cols", function(
								sId, oContext) {
							var textTV = new sap.ui.commons.TextView();
							var bindString = oContext.getProperty("BindingAttribute");
							return new sap.ui.table.Column(sId, {
								label : "{ColumnName}",
								template : textTV.bindText(bindString),
								sortProperty : bindString,
								filterProperty : bindString

							});
						});
						DeviationTable.bindRows("/DeviationRows");
						var deviationPanel = new sap.ui.commons.Panel({height:'200px'});
						deviationPanel.setTitle(new sap.ui.core.Title({
							text : "Deviation::"+OperationValue+"::"+dcsName
						}));							
						deviationPanel.addContent(DeviationTable);
						serverResponseDT.setColSpan(10);
						serverResponseDT.addContent(deviationPanel);
						layout.createRow(serverResponseDT);
						 
						
					}
					}
				});
		}
		
		
		function dataCollectionSet(DcsName,OperationValue,checkdcsName)
		{
			var viewData = {};
			viewData.EntityName = "DataCollectionSetAttribute";
			viewData.Condition = [ {
				ColumnName : "DcsName",
				Value : DcsName
			}];
			viewData.Projection = {
				AttributeName : true,
				AttributeType : true,
				Length : true,
				Precision : true,
				LowerLimit : true,
				UpperLimit : true,
				DefaultValue : true
			};
			viewData.schemaName = schemaPackName;
			viewData.cdsName = cdsName;
			$.ajax({
						type : "POST",
						url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
	
						contentType : "application/json",
						data : JSON.stringify(viewData),
						dataType : "json",
						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
	
							var dcsCols = data;
							if (data != null
									&& data.length > 0) {
								console.log("My Dcs",dcsCols);
								var firstColumn = [ {
									"AttributeName" : "SerialNumber",
									"ModifiedAttributeName" : "SerialNumber",
								} ];
								for (var index = 0; dcsCols.length > index; index++) {
									var currentRow = dcsCols[index];
									if (currentRow.AttributeName != null
											&& currentRow.LowerLimit != null
											&& currentRow.UpperLimit != null) {
										if(currentRow.AttributeType=="DecimalFloat")
											{
										dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
												+ "["
												+ roundUsing(Math.floor, currentRow.LowerLimit, 3)
												+ " - "
												+ roundUsing(Math.floor, currentRow.UpperLimit, 3)
												+ ","
												+ "Def:"
												+ currentRow.DefaultValue
												+ "]";
										firstColumn.push(dcsCols[index]);
											}
										else
											{
											dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
											+ "["
											+ currentRow.LowerLimit
											+ " - "
											+ currentRow.UpperLimit
											+ ","
											+ "Def:"
											+ currentRow.DefaultValue
											+ "]";
											//console.log("3",dcsCols[index]);
									firstColumn
											.push(dcsCols[index]);
											}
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
										dateAttributes[dateAttributes.length] = currentRow.AttributeName;
									}
								}
	
								var ind =firstColumn.length;
								firstColumn.push({
									"AttributeName" : "Axis",
									"ModifiedAttributeName" : "Axis",
								});
								dcsCols = firstColumn;
								
								var viewData = {};
								viewData.EntityName = DcsName;
								viewData.Cmd = "GETDCSITEMVALUE";
								viewData.UnitNumber = BMR_UNIT_NUMBER;
								viewData.OperationName = OperationValue;
								viewData.schemaName = schemaPackName;
								viewData.cdsName = cdsName;
								$.ajax({
											type : "POST",
											url : "/"+schemaPackName+"/xsds/designer/AddOrRemoveDCSDataService.xsjs",
											contentType : "application/json",
											data : JSON
													.stringify(viewData),
											dataType : "json",
	
											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
													data) {
												
												if(data.length>0){
												console
														.log("dcsVals"
																+ JSON
																		.stringify(data)
																+ data.length);
												var dcsModel = new sap.ui.model.json.JSONModel();
											
												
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
	
												dcsModel
														.setData({
															dcsCols : dcsCols,
															dcsRows : data
														});
												
												var printDcs1={};
												printDcs1.checkDcsName=checkdcsName;
												printDcs1.DcsOperationName=OperationValue;
												printDcs1.Name=DcsName;
												printDcs1.Column=dcsCols;
												printDcs1.Rows=data;
												dcsAllObject[dcsAllObject.length]=printDcs1;
												//console.log("ALL DCS DATA--->",dcsAllObject);
												
												var dcsDataTable = new sap.ui.table.DataTable(
														{
															visibleRowCount :6,
															selectionMode : sap.ui.table.SelectionMode.Single,
															editable : true,
														});
												dcsDataTable.setModel(dcsModel);
												dcsDataTable.bindAggregation(
																"columns",
																"/dcsCols",
																function(
																		sId,
																		oContext) {
																	var textTF = new sap.ui.commons.TextField();
																	textTF
																			.setEditable(false);
																	return new sap.ui.table.Column(
																			sId,
																			{
																				label : "{ModifiedAttributeName}",
																				template : textTF
																						.bindValue(oContext
																								.getProperty("AttributeName")),
	
																			});
																});
												dcsDataTable.bindRows("/dcsRows");
												var dcsPanel = new sap.ui.commons.Panel({height:'200px'});
												dcsPanel.setTitle(new sap.ui.core.Title({
													text : "DCS Collected At:"+OperationValue+"::"+DcsName
												}));							
												dcsPanel.addContent(dcsDataTable);												
												serverResponseDT.setColSpan(10);
												serverResponseDT.addContent(dcsPanel);
												layout.createRow(serverResponseDT);	
												//Print Variable
											
												
												DCSValue    =  DcsName;
												var DCS_GRAPH_PANEL_OBJ = createPanelAndView("DCS Graph For::"+DcsName, "com.atachi.base.shopfloor.bmrReport.BmrGraph");
												serverResponseDT.setColSpan(10);
												serverResponseDT.addContent(DCS_GRAPH_PANEL_OBJ);
												layout.createRow(serverResponseDT);	
												}															
											},
											error : function(
													response) {
												console
														.log(
																"Request Failed==>",
																response);
												serverResponse.setText("Table not created in Designer Dcs");
												//dcsDataTable.unbindColumns();
											},
	
										});
							}
						}
						});
		}
// Print Code starting
		
		var processDataPrintButton = new sap.ui.commons.Button({
			text : "Print",
			style : sap.ui.commons.ButtonStyle.Accept,
			press : function(){
				var printUnitNumber=unitNumberTF.getValue();
				if(printUnitNumber!="")
				{
				 var sOption="toolbar=yes,location=yes,directories=yes,menubar=yes,";
			      sOption+="scrollbars=yes,width=1000,height=800,left=25,top=25";
			    
			  
			   //  winprint=window.open("","NGIMES",sOption);style='border : 2px solid black;padding: 5px;text-align: left;''
			      winprint = window.open("about:blank");
			      winprint.document.write("<html>");
			      winprint.document.write("<head><style>Caption {text-align: left;}" +
			      		
			      		"tr,td{font-family:Arial;font-size:11px;},h3,p{font-family:Arial;font-size:11px;}</style>");
			  
			      winprint.document.write("</head>");
			      
			      winprint.document.write("<body>");
			    
			      winprint.document.write('<input type="button" value="PRINT PAGE" onclick="window.focus();window.print();window.close();" />');
			     
			     winprint.document.write('<center><h2 style="font-family:Arial;">Process Set BMR Report</h2></center>');
			     
			      winprint.document.write("<table style='border-collapse:collapse; border:2px solid black;'width='100%'><tr><td style='border : 2px solid black;padding: 5px;text-align: left;'><h3>Batch Number </td><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+BMR_UNIT_NUMBER+"<h3></td></tr></table><br>");
			      
			    //Batch Manufacturing Record
				     	  
			     printTempData = "<table style='border-collapse:collapse; border:2px solid black;'width='100%'>" +
			            "<tr><h3>BATCH MANUFACTURING RECORD</h3><tr>" +
			     		"<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>Product Name:: </td>" +
			     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+batchManufacturingRecord[0].PartKey.PartName+"</td>" +
			      		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>Strength:: </td>" +
			      		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+""+"</td></tr>" +
			      		"<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>BMR NO:: </td>" +
			      		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+bmrItemName+"</td>" +
			      		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>	Batch Size in KG:: </td>" +
			      		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+""+"</td></tr>" +	
			      		"<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>Product Code::</td>" +
			      		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+batchManufacturingRecord[0].PartKey.PartDescription+"</td>" +
			      		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>	Batch Size in Unit::</td>" +
			      		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+ batchManufacturingRecord[0].PartKey.UOM+"</td></tr>" +
			      		"<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>Shelf Life:: </td>" +
			      		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+batchManufacturingRecord[0].PartKey.ExpirationDate+"</td>" +
			      		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>	Batch No:: </td>" +
			      		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+printUnitNumber+"</td></tr>" +
			      					"</table><br>";
				     
			      

			      
	
					
			      //General Instractions Print
			     if(workInstructionAllObjects!=null||workInstructionAllObjects!="")
			    	 {
			      printTempData +="<table style='border-collapse:collapse; border:2px solid black;'width='100%'>" ;
			      for(var windex=0;windex<workInstructionAllObjects.length;windex++){
			
			   		
			      printTempData+="<tr><h3>"+workInstructionAllObjects[windex].panelTitle+"</h3><tr>" +
				  "<tr><p style='font-family:Arial;white-space: pre;'><font size='1'>"+workInstructionAllObjects[windex].freeTextData+"</font></p></tr>";
			      }
			      printTempData +='</table><br>';   
			    	 }
			  
			     
			     // Abbrevaition Data Print//
				  

	             if(BMR_UNIT_NUMBER!=""){
	            	  printTempData +=
	            		"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
	            		"<tr><h3>"+"Abbreviation:"+"</h3><tr>" +
	            		"<tr><th >S.NO</th>" +
	            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Abbreviation Name</th>" +
	            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Full Form</th>" +
	            		"</tr>";
	             
	            
	             for(var i=0;i<abbreviationObjects.length;i++){
	            	var rowData=abbreviationObjects[i].rows;
	             }
	            	  for(var i=0;i<rowData.length;i++){	
	            		  printTempData+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(i+1)+"</td>" +
	              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(rowData[i].AbbreviationName)+'</td>'+
	              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(rowData[i].AbbreviationDescription)+'</td>'+
	              		'</tr>';
	               }
	           
	            	  printTempData +='</table><br>';   
	             }
			 
			    
			     
				
			    // Recipes Data Print
			    
	         
	             if(BMR_UNIT_NUMBER!=""){
	            	 printTempData+=
	            		"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
	            		"<tr><h3>"+"Receipes::"+BMR_UNIT_NUMBER+"("+"Bill Of Materials(Quantity/"+Quantity+"Kg)"+"</h3><tr>" +
	            		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" +
	            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>BomItem Name</th>" +
	            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>planned Qty</th>" +
	            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Level</th>" +
	            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Sequence</th>" +
	            		"</tr>";
	             
	            if(workRecipesObjects!=""){
	             for(var i=0;i<workRecipesObjects.length;i++){
	            	var recipesData=workRecipesObjects[i].rows;
	             }
	            
	            	  for(var i=0;i<recipesData.length;i++){	
	            		  printTempData+=
	            	    "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(i+1)+"</td>" +
	              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(recipesData[i].BomItemName)+'</td>'+
	              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(recipesData[i].PlannedQty)+'</td>'+
	              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(recipesData[i].Level)+'</td>'+
	              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(recipesData[i].Sequence)+'</td>'+
	              		'</tr>';
	               }
	             }
	            	  printTempData+='</table><br>';   
	             }
	             
	             // Print image Data
	             var printImage1=document.getElementById('image1').outerHTML;
	             var printImage2=document.getElementById('image2').outerHTML;
	             if(bmrObject1.FileName!=null && bmrObject1.FileName!= "" && bmrObject1.FileName!=NaN)
					{
	            	 printTempData+="<table style='border-collapse:collapse; border:2px solid black;'width='100%'><Caption>"+bmrObject1.FileName+"</Caption><tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+printImage1+"</td></tr></table><br>";
	            	 }
				 if(bmrObject1.FileName1!=null && bmrObject1.FileName1!= "" && bmrObject1.FileName1!=NaN)
					{
	            	 printTempData+="<table style='border-collapse:collapse; border:2px solid black;'width='100%'><Caption>"+bmrObject1.FileName1+"</Caption><tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+printImage2+"</td></tr></table><br>";
	            	 }
	            
	         	
	            
	             
	           
			     
	             // WeighingandDispensing Data Print
	     	  
	             if(BMR_UNIT_NUMBER!=""){
	            	   printTempData+=
	            		"<table style='border-collapse:collapse; border:2px solid black;'width='100%'>" +
	            		"<tr><h3>"+"Weighing And Dispensing:"+BMR_UNIT_NUMBER+"</h3><tr>" +
	            		"<tr><th >S.NO</th>" +
	            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Part Name</th>" +
	            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>IngredientName</th>" +
	            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>RecommendedWeight</th>" +
	            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>GrossWeight</th>" +
	            		//"<th style='border : 2px solid black;padding: 5px;text-align: left;'>TareWeight</th>" +
	            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ActualWeight</th>" +
	            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>EquipmentName</th>" +
	              		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>" +
	            		//"<th style='border : 2px solid black;padding: 5px;text-align: left;''>OperatorName</th>" +
	            		
	            		"</tr>";
	             
	            
	             for(var i=0;i<weighingObjects.length;i++){
	            	var rowData=weighingObjects[i].rows;
	             }
	            	  for(var i=0;i<rowData.length;i++){	
	            		  printTempData+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(i+1)+"</td>" +
	            		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(rowData[i].PartKey.PartName)+'</td>'+
	            	 	"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(rowData[i].IngredientName)+'</td>'+
	              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(rowData[i].RecommendedWeight)+'</td>'+
	              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(rowData[i].GrossWeight)+'</td>'+
	              		//"<td >"+(rowData[i].ContextId.TareWeight)+'</td>'+
	              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(rowData[i].ActualWeight)+'</td>'+
	              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(rowData[i].EquipmentName)+'</td>'+
	              		"<td style='border : 1px solid black;padding: 5px;text-align: left;'>"+(rowData[i].Status)+'</td>'+
	              		//"<td >"+(rowData[i].ContextId.EmployeeName)+'</td>'+
	              		'</tr>';
	               }
	           
	            	  printTempData+='</table><br>';   
	             }
			 
	             
			 
	         
	             //*********Start  Operation Print**************//*  
	         
	          
	            
			   
	         	if (bmrObject != null) 
				{					
				   /*for(var index=0;index<bmrObject.length;index++)
				    {*/
	         		 for (var lccIndex = 0; lccIndex<operationPrintObject.length; lccIndex++) {
	         			  var bmrOperationName =operationPrintObject[lccIndex].operationName;
	         			 printTempData+="<h3>***********************Operation::"+bmrOperationName+"---"+"Starts Here"+"*******************</h3>";	
					
					 			
					
	         			 
	 			//---------------------------------------------------------------------------
	         
	         			
	         		if(operationPrintObject[lccIndex].dcsName1!=null && operationPrintObject[lccIndex].dcsName1!=""
	         			||operationPrintObject[lccIndex].dcsName2!=null && operationPrintObject[lccIndex].dcsName2!="")	
		         		{	
		         
	         		var dcsFlag1=true;
	         		var dcsFlag2=true;
		   	         for (var dcsIndex = 0; dcsIndex<dcsAllObject.length; dcsIndex++) {
						 
					
		   	        	 
		   	      	if("dcs1"==dcsAllObject[dcsIndex].checkDcsName){
		   	      
		   	      	if(operationPrintObject[lccIndex].operationName==dcsAllObject[dcsIndex].DcsOperationName)	
					{ 	
					if(operationPrintObject[lccIndex].dcsName1==dcsAllObject[dcsIndex].Name)	
					{ 
						
			   	     	if(dcsFlag1){
			   	      	printTempData+="<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" +
	      				"<tr><h3>DataCollection Set - 1</h3></tr>" ;
			   	     dcsFlag1=false;
			   	     	}
					var currentRow =dcsAllObject[dcsIndex].Column;
					 var row=dcsAllObject[dcsIndex].Rows;
	          	//  var currentRow =operationPrintObject[dcsIndex].Column;			
	          //	printTempData+="<p>"+operationPrintObject[index].Name+"</p>";
	          	printTempData+="<table style='border-collapse:collapse; border:2px solid black;'width='100%'><tr>" +
	          	"<tr><td colspan='auto' style='border : 2px solid black;padding: 5px;text-align: left;'><h4>"+
	          	"DCS Collected At:"+operationPrintObject[lccIndex].operationName+"::"+dcsAllObject[dcsIndex].Name +"</td></tr></h4>";	;
							for(i=0;i<currentRow.length;i++){
								printTempData+="<th style='border : 2px solid black;' width='8%'>"+currentRow[i].ModifiedAttributeName+"</th>" ;
					            	}
								
									printTempData+="<tr>";
					            		for(i=0;i<currentRow.length;i++){
					            			printTempData+="<td ><table style='border : 1px solid black;' width='100%'><th>";
					            				for (var checkIndex = 0; checkIndex < row.length; checkIndex++) {
					            					printTempData+="<tr ><td style='border : 1px solid black;' width='100%'>"+(row[checkIndex][currentRow[i].AttributeName])+"</td></tr>";
							           				}
					            				printTempData+="</th></table></td>";
					            }
					            		printTempData+="</tr>";
					            		printTempData+="</tr>";
					            		printTempData+="</table>";									            	 		
		   	         		}
		   	      	}
		   	     printTempData+='</table>';
		   	         }		 
		   	         		
		         				
		         		
		         						
	        	 
				
	   	        	 
	   	      	if("dcs2"==dcsAllObject[dcsIndex].checkDcsName){
	   	     
	   	    
	   	      	if(operationPrintObject[lccIndex].operationName==dcsAllObject[dcsIndex].DcsOperationName)	
				{ 	
				if(operationPrintObject[lccIndex].dcsName2==dcsAllObject[dcsIndex].Name)	
				{ 
					
			  if(dcsFlag2){
			   	 printTempData+="<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" +
		 		"<tr><h3>DataCollection Set - 2</h3></tr>" ;
	   	      	dcsFlag2=false;
			   	     	}	
				var currentRow =dcsAllObject[dcsIndex].Column;
				 var row=dcsAllObject[dcsIndex].Rows;
          	//  var currentRow =operationPrintObject[dcsIndex].Column;			
          //	printTempData+="<p>"+operationPrintObject[index].Name+"</p>";
          	printTempData+="<table style='border-collapse:collapse; border:2px solid black;'width='100%'><tr>" +
          	"<tr><td colspan='auto' style='border : 2px solid black;padding: 5px;text-align: left;'><h4>"+
          	"DCS Collected At:"+operationPrintObject[lccIndex].operationName+"::"+dcsAllObject[dcsIndex].Name +"</td></tr></h4>";	;
						for(i=0;i<currentRow.length;i++){
							printTempData+="<th style='border : 2px solid black;' width='8%'>"+currentRow[i].ModifiedAttributeName+"</th>" ;
				            	}
							
								printTempData+="<tr>";
				            		for(i=0;i<currentRow.length;i++){
				            			printTempData+="<td ><table style='border : 1px solid black;' width='100%'><th>";
				            				for (var checkIndex = 0; checkIndex < row.length; checkIndex++) {
				            					printTempData+="<tr ><td style='border : 1px solid black;' width='100%'>"+(row[checkIndex][currentRow[i].AttributeName])+"</td></tr>";
						           				}
				            				printTempData+="</th></table></td>";
				            }
				            		printTempData+="</tr>";
				            		printTempData+="</tr>";
				            		printTempData+="</table>";									            	 		
	   	         		}
	   	      	}
	   	      	
	   	     printTempData+='</table>';
	   	        
	   	      	
	   	      	
	   	      	
	   	      	
	   	      	}		 
	   	    }
	         				
		   
		  //---------------------------------------------------------------------------   	         
		   	     
		   	      // Deviations Print
	         		
	         		var deviationFlag1=true;
	         		var deviationFlag2=true;
		   	for (var deviationIndex = 0; deviationIndex<deviationAllObject.length; deviationIndex++) {
				
		   		if("dcs1"==deviationAllObject[deviationIndex].CheckDeviation){
		   	      if(operationPrintObject[lccIndex].operationName==deviationAllObject[deviationIndex].DeviationOperationValue){ 	
					if(operationPrintObject[lccIndex].dcsName1==deviationAllObject[deviationIndex].DeviationName){ 
						if(deviationFlag1){
			   	        	printTempData+="<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" +
			   	      					"<tr><h3>Deviation - 1</h3></tr>" ;
			   	            deviationFlag1=false;
			   	     	 }
					//var currentRow =deviationAllObject[deviationIndex].DeviationCols;
					 var deviationRow=deviationAllObject[deviationIndex].DeviationRows;
	          	//  var currentRow =operationPrintObject[dcsIndex].Column;			
	     
	          	printTempData+="<table style='border-collapse:collapse; border:2px solid black;'width='100%'>" +
	          	"<tr><td colspan='auto' style='border : 2px solid black;padding: 5px;text-align: left;'><h4>"+
	          	"Deviation::"+deviationAllObject[deviationIndex].DeviationOperationValue+"::"+deviationAllObject[deviationIndex].DeviationName+"</h4></td></tr>";	;
				 printTempData+=
         	
         		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" +
         		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Number</th>" +
         		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>DCS Source</th>" +
         		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>DCS Source Name</th>" +
         		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>OpenedAt</th>" +
         	//	"<th style='border : 2px solid black;padding: 5px;text-align: left;'>OpenedBy</th>" +
         		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ClosedAt</th>" +
         	//	"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ClosedBy</th>" +
         		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Deviation Status</th></tr>" ;
								
				 for(var i=0;i<deviationRow.length;i++){	
					printTempData+=
								 "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(i+1)+"</td>" +
					    		    "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow[i].UnitObj.UnitNumber)+'</td>'+
					    		    "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow[i].DataSource)+'</td>'+
					    		    "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow[i].DataSourceName)+'</td>'+
					    		    "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow[i].OpenedAt)+'</td>'+
					    		  //"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow[i].OpenedContextObj.EmployeeName)+'</td>'+
					    		    "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow[i].ClosedAt)+'</td>'+
					    		  //"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow[i].ClosedContextObj.EmployeeName)+'</td>'+
					    		    "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow[i].Status)+'</td>'+
					    		    '</tr>';
					             }				
					printTempData+="</table>";
					printTempData+="</table>";									            	 		
		   	        }
		   	      	}
		   	        printTempData+='</table>';
		   	        }		 
		   	         		
		         				
		         		
		         						
	        	 
				
	   	      	 
	   	  if("dcs2"==deviationAllObject[deviationIndex].CheckDeviation){
	   	      if(operationPrintObject[lccIndex].operationName==deviationAllObject[deviationIndex].DeviationOperationValue){ 	
				if(operationPrintObject[lccIndex].dcsName2==deviationAllObject[deviationIndex].DeviationName){ 
					if(deviationFlag2){
			   	      printTempData+="<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" +
		 		                     "<tr><h3>Deviation - 2</h3></tr>" ;
			   	                     deviationFlag2=false;
			   	     	}	
				  //var currentRow =deviationAllObject[deviationIndex].DeviationCols;
				    var deviationRow1=deviationAllObject[deviationIndex].DeviationRows;
		              printTempData+="<table style='border-collapse:collapse; border:2px solid black;'width='100%'><tr>" +
                   	"<tr><td colspan='auto' style='border : 2px solid black;padding: 5px;text-align: left;'><h4>"+
                	" Deviation::"+deviationAllObject[deviationIndex].DeviationOperationValue+"::"+deviationAllObject[deviationIndex].DeviationName+"</h4></td></tr>";	
					  printTempData+=
        	        		       "<th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" +
        	        		       "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Number</th>" +
        	        		       "<th style='border : 2px solid black;padding: 5px;text-align: left;'>DCS Source</th>" +
        	        		       "<th style='border : 2px solid black;padding: 5px;text-align: left;'>DCS Source Name</th>" +
        	        		       "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OpenedAt</th>" +
        	        		       "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OpenedBy</th>" +
        	        		       "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ClosedAt</th>" +
        	        		       "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ClosedBy</th>" +
        	        		       "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Deviation Status</th>" ;
					for(var i=0;i<deviationRow1.length;i++){	
					  				printTempData+=
					  								"<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(i+1)+"</td>" +
					  								"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow1[i].UnitObj.UnitNumber)+'</td>'+
					  								"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow1[i].DataSource)+'</td>'+
					  								"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow1[i].DataSourceName)+'</td>'+
					  								"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow1[i].OpenedAt)+'</td>'+
					  								//"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow[i].OpenedContextObj.EmployeeName)+'</td>'+
					  								"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow1[i].ClosedAt)+'</td>'+
					  								//"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow[i].ClosedContextObj.EmployeeName)+'</td>'+
					  								"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(deviationRow1[i].Status)+'</td>'+
					  								'</tr>';
											}	
									printTempData+="</table>";	
				            		printTempData+="</table>";
										}
	   	      						}
	   	      						printTempData+='</table>';
	   	        
	   	      	    			}	 
		   					} 	
		         		}     		
	         		
		             
		            	
	         		
					//---------------------------------------------------------------------------
					  
					   
					var LCCArray=[];
					if (bmrObject[lccIndex].LCC1 != null && bmrObject[lccIndex].LCC1 != "")
						{
						LCCArray[LCCArray.length] = bmrObject[lccIndex].LCC1;
						}
						
					if (bmrObject[lccIndex].LCC2 != null && bmrObject[lccIndex].LCC2 != "")
						{
						LCCArray[LCCArray.length] = bmrObject[lccIndex].LCC2;
						}
						
					if (bmrObject[lccIndex].LCC3 != null && bmrObject[lccIndex].LCC3 != "")
						{
						LCCArray[LCCArray.length] = bmrObject[lccIndex].LCC3;
						}
						
				if(LCCArray.length>0)
					{
						function lccDataToLayout(data){
			          		
		          			if(lccflag1){
		          				printTempData+=
				            	  	"<tr>"+
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'></th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>StartTime<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+data.StartTimeStamp+"</td></th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>FinishTime<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+data.FinishTimeStamp+"</td></th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'></th>" +
				            		"</tr>";
		          				printTempData+=
				            	  	"<tr>"+
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'></th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>DoneBy<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+data.CreatedBy+"</td></th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>CheckedBy<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+data.CreatedBy+"</td></th>" +
				            	    "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Date<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+data.CreatedTimeStamp+"</td></th>" +
				              		
				            		"</tr>";
		          				printTempData+=
				            	  	"<tr>"+
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Parameter</th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>EquipmentID</th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Observations</th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Capacity</th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Area</th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Remarks</th>" +
				            		//"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Date</th>" +
				              		
				            		"</tr>";
		          				lccflag1 = false;
		          			}
		          			printTempData+="<tr>"+
			            		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.Parameter)+'</td>'+
			            	 	"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.EquipmentID)+'</td>'+
			              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.Observations)+'</td>'+
			              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.Capacity)+'</td>'+
			              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.Area)+'</td>'+
			              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.Remarks)+'</td>'+
			             
			              		'</tr>';
			          			
		          			
		          			
			          	}
		          	 	
								 
			            	  var lccPrintData =operationPrintObject[lccIndex].data;		
					    
					   
								var tempLccName ="";
								lccflag1 = true;
								
								if(lccPrintData!="")
								{
									tempLccName = lccPrintData[0].LccName;
									  printTempData+="<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" +
								   		"<h4><tr><td colspan='6' style='border : 2px solid black;padding: 5px;text-align: left;'>"+
									  BMR_UNIT_NUMBER + "_LCC_" + lccPrintData[0].LccName+"</td></tr><h4>";		
									
									
									for (var i = 0; i < lccPrintData.length; i++) 
									{
										if (tempLccName == lccPrintData[i].LccName) 
										{
											lccDataToLayout(lccPrintData[i]);	
											
										}else
										{
											lccflag1 = true;		
											
											
											 printTempData+="<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" +
										   		"<h4><tr><td colspan='6' style='border : 2px solid black;padding: 5px;text-align: left;'>"+
											  BMR_UNIT_NUMBER + "_LCC_" + lccPrintData[i].LccName+"</td></tr></h4>";	
											
											lccDataToLayout(lccPrintData[i]);									
											tempLccName = lccPrintData[i].LccName;
										
										}
										
									}
									printTempData+='</table><br>';
									printTempData+="</table><br>";	
									printTempData+="</table><br>";		
									    
								}
						 }
												
					
					
					
		
				
				   //---------------------------------------------------------------------------
			
				   
				    //---------------------------------------------------------------------------
					 var YCRArray=[];
					 if (bmrObject[lccIndex].YCR1 != null && bmrObject[lccIndex].YCR1 != ""){
						 YCRArray[YCRArray.length] = bmrObject[lccIndex].YCR1; 
					 }
						
					if (bmrObject[lccIndex].YCR2 != null && bmrObject[lccIndex].YCR2 != ""){
						YCRArray[YCRArray.length] = bmrObject[lccIndex].YCR2;
					}
						
					if (bmrObject[lccIndex].YCR3 != null && bmrObject[lccIndex].YCR3 != ""){
						YCRArray[YCRArray.length] = bmrObject[lccIndex].YCR3;
					}
						
				 	function ycrDataToLayout(data){
				 		if (data.Key == 'HeaderText') {
	          	 		//	printTempData+="<tr><td><p> "+ data.Value+" </p></td></tr>";
	    	          		
	          				
	          			}else{
	          				
	          			if(flag2){
	          				
	          				printTempData+=
			            	  	"<tr>"+
			            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Process</th>" +
			            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Observation</th>" +
			            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>StartTime</th>" +
			            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>FinishTime</th>" +
			            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>DoneBy</th>" +
			            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>CheckedBy</th>" +
			            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Date</th>" +
			              		
			            		"</tr>";
	          				flag2 = false;
	          			}
	          			printTempData+="<tr>"+
		            		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.Key)+'</td>'+
		            	 	"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.Value)+'</td>'+
		              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.StartTimeStamp)+'</td>'+
		              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.FinishTimeStamp)+'</td>'+
		              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.CreatedBy)+'</td>'+
		              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.CheckedBy)+'</td>'+
		              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.CreatedTimeStamp)+'</td>'+
		              		'</tr>';
		          			
	          			}
	          			
	          	 		
		          	}
					
					
					  var ycrPrintData =operationPrintObject[lccIndex].ycrData;	
					if(YCRArray.length>0){
				
			
						tempYcrName = "";
						tempSetName = "";
						flag2 = true;
						if(ycrPrintData.length>0)
						{
							
							tempYcrName = ycrPrintData[0].YcrName;
							tempSetName = ycrPrintData[0].SetName;
							
							 printTempData+="<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" +
						   		"<tr><td colspan='7' style='border : 2px solid black;padding: 5px;text-align: left;'><h4>"+
							  BMR_UNIT_NUMBER + "_YCR_" + ycrPrintData[0].YcrName+"/"+ycrPrintData[0].SetName+"</h4></td></tr>";		
							
							
							
						
							for (var i = 0; i < ycrPrintData.length; i++) 
							{
								if (tempYcrName == ycrPrintData[i].YcrName) 
								{
									if (tempSetName == ycrPrintData[i].SetName) {
										ycrDataToLayout(ycrPrintData[i]);											
									} else 
									{
										flag2 = true;
										
										 printTempData+="<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" +
									   		"<tr><td colspan='7' style='border : 1px solid black;padding: 5px;text-align: left;'><h4>"+
										  BMR_UNIT_NUMBER + "_YCR_" + ycrPrintData[i].YcrName+"/"+ycrPrintData[i].SetName+"</h4></td></tr>";	
										
										
										
										 ycrDataToLayout(ycrPrintData[i]);
										tempSetName = ycrPrintData[i].SetName;										
									}	
								}else
								{
									flag2 = true;									
									
									 printTempData+="<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" +
								   		"<tr><td colspan='7' style='border : 1px solid black;padding: 5px;text-align: left;'>"+
									  BMR_UNIT_NUMBER +"_YCR_" + ycrPrintData[i].YcrName+"/"+ycrPrintData[i].SetName+"</h4></td></tr>";	
									
									 ycrDataToLayout(ycrPrintData[i]);									
									tempYcrName = ycrPrintData[i].YcrName;;
									tempSetName = ycrPrintData[i].SetName;
								}
								
							}
						
							printTempData+='</table><br>';
							printTempData+="</table><br>";	
							printTempData+="</table><br>";	
							
							
						}
						
					
					}
	         		
				//---------------------------------------------------------------------------			
					
						
				var PDSArray=[];
				if (bmrObject[lccIndex].PDS1 != null && bmrObject[lccIndex].PDS1 != ""){
					PDSArray[PDSArray.length]=bmrObject[lccIndex].PDS1;	
				}
					
				if (bmrObject[lccIndex].PDS2 != null && bmrObject[lccIndex].PDS2 != ""){
					PDSArray[PDSArray.length]=bmrObject[lccIndex].PDS2;	
				}
					
				if (bmrObject[lccIndex].PDS3 != null && bmrObject[lccIndex].PDS3 != ""){
					PDSArray[PDSArray.length]=bmrObject[lccIndex].PDS3;
				}
					
				if(PDSArray.length>0)
				{
									
						var tempPdsName = "";
						var tempSetName = "";
						flagPds = true;
					 	function pdsDataToLayout(data){
					 		if (data.Key == 'HeaderText') {
		          	 		//	printTempData+="<tr><td><p> "+ data.Value+" </p></td></tr>";
		    	          		
		          				
		          			}else{
		          				
		          			if(flagPds){
		          				
		          				printTempData+=
				            	  	"<tr>"+
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Process</th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Observation</th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>StartTime</th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>FinishTime</th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>DoneBy</th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>CheckedBy</th>" +
				            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Date</th>" +
				              		
				            		"</tr>";
		          				flagPds = false;
		          			}
		          			printTempData+="<tr>"+
			            		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.Key)+'</td>'+
			            	 	"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.Value)+'</td>'+
			              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.StartTimeStamp)+'</td>'+
			              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.FinishTimeStamp)+'</td>'+
			              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.CreatedBy)+'</td>'+
			              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.CheckedBy)+'</td>'+
			              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(data.CreatedTimeStamp)+'</td>'+
			              		'</tr>';
			          			
		          			}
		          			
		          	 		
			          	}
								
						 var pdsPrintData =operationPrintObject[lccIndex].pdsData;	
						if (pdsPrintData.length > 0) 
						{
														
							tempPdsName = pdsPrintData[0].PdsName;
							tempSetName = pdsPrintData[0].SetName;
						
							 printTempData+="<br><table style='border-collapse:collapse; border:3px solid black;'width='100%' >" +
						   		"<tr><td colspan='7' style='border : 2px solid black;padding: 5px;text-align: left;'><h4>"+
							  BMR_UNIT_NUMBER + "_PDS_" + pdsPrintData[0].PdsName+"/"+pdsPrintData[0].SetName+"</h4></td></tr>";		
							
												
							for (var i = 0; i < pdsPrintData.length; i++) 
							{
								if (tempPdsName == pdsPrintData[i].PdsName) 
								{
									if (tempSetName == pdsPrintData[i].SetName) {
										pdsDataToLayout(pdsPrintData[i]);											
									} else 
									{
										flagPds = true;
										
										
										 printTempData+="<br><table style='border-collapse:collapse; border:3px solid black;'width='100%' >" +
									   		"<tr><td colspan='7' style='border : 1px solid black;padding: 5px;text-align: left;'><h4>"+
										  BMR_UNIT_NUMBER + "_PDS_" + pdsPrintData[i].PdsName+"/"+pdsPrintData[i].SetName+"</h4></td></tr>";		
										
										
										 pdsDataToLayout(pdsPrintData[i]);
										tempSetName = pdsPrintData[i].SetName;										
									}	
								}else
								{
									flagPds = true;									
									
									 printTempData+="<br><table style='border-collapse:collapse; border:3px solid black;'width='100%' >" +
								   		"<tr><td colspan='7' style='border : 1px solid black;padding: 5px;text-align: left;'><h4>"+
									  BMR_UNIT_NUMBER  +"_PDS_" + pdsPrintData[i].PdsName+"/"+pdsPrintData[i].SetName+"</h4></td></tr>";		
									pdsDataToLayout(pdsPrintData[i]);									
									tempPdsName = pdsPrintData[i].PdsName;;
									tempSetName = pdsPrintData[i].SetName;
								}
								
							}
							printTempData+='</table><br>';
							printTempData+="</table><br>";	
							printTempData+="</table><br>";	
						}
						
					
				
		}
	         		 }	
				
		}
	             
	             
			    winprint.document.write(printTempData);
			    winprint.document.write('</body>');
			 
			    winprint.document.write("</html>");
			    winprint.window.stop();
			   
			
				
			}
				}
		});

	/*	function createPanelAndAddObject(panelDesc) {
			var panel = new sap.ui.commons.Panel();
			panel.setTitle(new sap.ui.core.Title({
				text : panelDesc
			}));
			panel.addStyleClass("SP_EDHR_UnitHistoryTable");
			panel.removeAllContent();
			panel.addContent(contentObj);
			return panel;
		}*/

		layout.createRow(unitNumberLabel, unitNumberTF, unitNumberBtn,processDataPrintButton);
		var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		serverResponseMLC.setColSpan(6);
		serverResponseMLC.addContent(serverResponse);
		layout.createRow(serverResponseMLC);

		return layout;
	}
});