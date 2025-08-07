var partName 		= null;
var batchNumber 	= null;
sap.ui.jsview("com.atachi.base.shopfloor.Material_Summary",{
					getControllerName : function() {
						return "com.atachi.base.shopfloor.Material_Summary";
					},
			createContent : function(oController) {
						var materialIssuedCols ={
						"colls" : [{
							"ColumnName" 		: "Part Name",
							"BindingAttribute"  : "PartKey/PartName"
						},{
							"ColumnName" 		: "Batch Number",
							"BindingAttribute" 	: "BatchNo"
						},{
							"ColumnName" 		: "Receiving Batch Number",
							"BindingAttribute" 	: "ReceivingBatchNumber"
						},{
							"ColumnName" 		: "IngredientName",
							"BindingAttribute" 	: "IngredientName"
						},{
							"ColumnName" 		: "Recommended Weight",
							"BindingAttribute" 	: "RecommendedWeight"
						},{
							"ColumnName" 		: "Actual Weight",
							"BindingAttribute" 	: "ActualWeight"
						},{
							"ColumnName" 		: "Gross Weight",
							"BindingAttribute" 	: "GrossWeight"
						},{
							"ColumnName" 		: "Tare Weight",
							"BindingAttribute" 	: "TareWeight"
						},{
							"ColumnName" 		: "Equipment Name",
							"BindingAttribute" 	: "EquipmentName"
						},{
							"ColumnName" 		: "Status",
							"BindingAttribute" 	: "Status"
						}
						]
					};
						
						
						var stockCols ={
							"cols" : [{
								"ColumnName" 		: "Part Name",
								"BindingAttribute" 	: "PartNumber"
							},{
								"ColumnName" 		: "PO Number",
								"BindingAttribute" 	: "PONumber"
							},{
								"ColumnName" 		: "Receiving Batch Number",
								"BindingAttribute" 	: "BatchNumber"
							},{
								"ColumnName" 		: "Actual Quantity",
								"BindingAttribute" 	: "ActualQuantity"
							},{
								"ColumnName" 		: "ReceivedQuantity",
								"BindingAttribute" 	: "ReceivedQuantity"
							},{
								"ColumnName" 		: "AvailableQuantity",
								"BindingAttribute" 	: "TotalQuantity"
							},{
								"ColumnName" 		: "RejectedQuantity",
								"BindingAttribute" 	: "RejectedQuantity"
							},{
								"ColumnName" 		: "LossQuantity",
								"BindingAttribute" 	: "LossQuantity"
							},{
								"ColumnName" 		: "SupplierName",
								"BindingAttribute" 	: "SupplierName"
							},{
								"ColumnName" 		: "TransporterName",
								"BindingAttribute" 	: "TransporterName"
							}
							]
						};
						
						
					   var materialStockdatavalue 		= null;
					   var MaterialPresentvalue 		= null;
					   var wipPrint						= null;
                       var printFlag					= false;
					   var layout = new sap.ui.commons.layout.MatrixLayout({
								layoutFixed 	: true,
								width 			: '1270px',
								widths 			: ['80px', '160px', '120px']
						});
						var unitNumberLabel = new sap.ui.commons.Label({
							text 			: "Part Name:"
						});						
						var oSearch = new sap.ui.commons.SearchField({
								enableListSuggest 		: false,
								enableClear 			: true,
								startSuggestion 		: 0,
								search : function(oEvent) {
									var filterValue = oEvent.getParameter("query");
									if (filterValue != "") {
										printFlag =true;
										console.log('filterValue', filterValue);
										console.log('partName', partName);
										console.log('batchNumber', batchNumber);
										loadMaterialMasterwithFilter(filterValue);
										MaterialIssuedTable.unbindRows();
										stockMasterDataTable.clearSelection();
										printBtn.setEnabled(true);
										pdfButton.setEnabled(true);
									} else
										printFlag=false
								},suggest : function(oEvent) {
									var filterValue = oEvent.getParameter("value");
									if (filterValue != "") {
									loadMaterialMasterwithFilter(filterValue);
									MaterialIssuedTable.unbindRows();
									stockMasterDataTable.clearSelection();
									printBtn.setEnabled(true);
									pdfButton.setEnabled(true);
									}
							   }	
                         });
						
						var stockMasterDataTable = new sap.ui.table.DataTable({   
									width 				: '1250px',
									visibleRowCount 	: 10,
									selectionMode 		: sap.ui.table.SelectionMode.Single
						});
						
						var MaterialIssuedTable = new sap.ui.table.DataTable({   
									width 			: '1250px',
									visibleRowCount : 10,
									selectionMode 	: sap.ui.table.SelectionMode.Single
						});
						var ServerResponse = new sap.ui.commons.TextView({
									design 			: sap.ui.commons.TextViewDesign.H5
						});
						
						refreshBtn = new sap.ui.commons.Button({
								text 	: "Refresh",
								press 	: function(){
								console.log('stockMasterDataTable',stockMasterDataTable.getRows())
								loadMaterialMaster();
								refreshValue();
								printBtn.setEnabled(true);
								pdfButton.setEnabled(true); 
							
							}
					    });
						
						//clear function
						function refreshValue(){
							MaterialIssuedTable.unbindRows();
							stockMasterDataTable.clearSelection();
							oSearch.setValue("");
							
						}
						
						function updatePDFQuery(oper){
							    var param 	    		    = {};
							    param.PartName   		    = partName
							    param.Status    		    = "ISSUED"
							    param.ReceivingBatchNumber  = batchNumber
							    
								var viewData 		= {};
								viewData.FormName 	= 'MaterialSummary';
								viewData.QueryName 	= 'MaterialSummary_Query';
								viewData.Operation 	= oper;
								viewData.paramVar 	= param;
								viewData.schemaName = schemaPackName;
								viewData.cdsName 	= cdsName;
								// start
								var problemUrl = "/"+schemaPackName+"/xsds/shopfloor/PDFQueryUpdate.xsjs?";
								$.ajax({
										method 			: 'POST',
										url 			: problemUrl,
										contentType 	: "application/json",
										data 			: JSON.stringify(viewData),
										beforeSend 		: function(data) {sap.ui.core.BusyIndicator.show(0);},
										complete 		: function(data) {sap.ui.core.BusyIndicator.hide();},
										async			: false,
										success 		: function(response) {
											console.log("Entered into Success "+response);
										},
										error 			: function(jqXHR, textStatus,errorThrown) {
											if(jqXHR.responseText == undefined){
												oResult.setText('undefined value from server');
											}else{
												oResult.setText(jqXHR.responseText);
											}
										}
								});
								// end
										
							
						}
						
						printBtn = new sap.ui.commons.Button({
							text 	: "Print",
							press 	: function() {
								if(stockMasterDataTable.getSelectedIndex()>-1){
									printRecords();
								}else{
									printStockRecords();
								    presentRecord();
								}
							}
					    });
						var pdfButton = new sap.ui.commons.Button({
							text  : "Save As PDF",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : function(){
							if(stockMasterDataTable.getSelectedIndex()>-1)
							{
								updatePDFQuery('reset');
								updatePDFQuery('update');
								var pdfData= 'MaterialSummary';
								var dbdet = schemaPackName; 
								var dsdet = schemaPackName;
								var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/pdfgen?';
								aUrl1 = addURLParams(aUrl1, 'flag','pdfgen');
								aUrl1 = addURLParams(aUrl1, 'pdfData',pdfData);
								aUrl1 = addURLParams(aUrl1, 'dbdet',dbdet);
								aUrl1 = addURLParams(aUrl1, 'dsdet',dsdet);
								console.log('PDF URL:',aUrl1);
								window.open(aUrl1);
							}
							else
								mbox("ERROR","Information","Select the Part Name")
							}
						});
						var materialIssuedModel 	= new sap.ui.model.json.JSONModel();
						var materialIssuedPrintData = null;
						var materialPrintData 		= null;
						loadMaterialMaster();
						
						function loadMaterialMaster(){
							ServerResponse.setText("");
							var viewData 		= {};
							viewData.EntityName = "MaterialMaster";
							viewData.Limit 		= 500;
							viewData.schemaName = schemaPackName;
							viewData.cdsName 	= cdsName;
							
							$.ajax({
									type 		: "POST",
									url 		: "/"+schemaPackName+"/xsds/shopfloor/IncomingStockDetails.xsjs",
									contentType : "application/json",
									data 		: JSON.stringify(viewData),
									dataType 	: "json",
									beforeSend 	: function(data) {sap.ui.core.BusyIndicator.show(0);},
									complete 	: function(data) {sap.ui.core.BusyIndicator.hide();},
									success 	: function(datavalue) {
											console.log("datavalue", datavalue);
											materialStockdatavalue 	= datavalue;
											materialPrintData 		= datavalue;
											wipPrint 				= datavalue;
											MaterialPresentvalue	= datavalue;
											stockUserModel.setData({
												rows : datavalue,
												stockCols : stockCols
											});
											stockMasterDataTable.setModel(stockUserModel);
											stockMasterDataTable.bindAggregation("columns","/stockCols/cols",function(sId,oContext) {
												var textTV = new sap.ui.commons.TextView();
												var bindString = oContext.getProperty("BindingAttribute");
												return new sap.ui.table.Column(sId,{
													label 			: "{ColumnName}",
													template 		: textTV.bindText(bindString),
													sortProperty 	: bindString,
													filterProperty  : bindString
												});
											});

											stockMasterDataTable.bindRows("/rows");
									     }
								});
						}
						stockMasterDataTable.attachRowSelect(function(event){
								var selectedRowIndex = event.getParameter("rowContext");
								partName = stockUserModel.getProperty("PartNumber", selectedRowIndex);
								batchNumber = stockUserModel.getProperty("BatchNumber", selectedRowIndex);
								masterIssuedBatchFilter(partName,batchNumber);
								console.log('part Name-'+ partName);
						});

						function masterIssuedFilter(partName){
							var viewData 		= {};
							viewData.EntityName = "Weighing";
							viewData.Limit 		= 500;
							viewData.Cmd   		= "Filter";
							viewData.PartNumber = partName;
							viewData.Condition	= [{
								ColumnName : "Status",
								Value : "ISSUED",
								ConType:"and"
							},{
								ColumnName : "PartKey.PartName",
								Value : partName,
								ConType:"and"
							}];
							viewData.schemaName = schemaPackName;
							viewData.cdsName 	= cdsName;
							
							$.ajax({
									type 		: "POST",
									url 		: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
									contentType : "application/json",
									data 		: JSON.stringify(viewData),
									dataType 	: "json",
									beforeSend 	: function(data) {sap.ui.core.BusyIndicator.show(0);},
									complete 	: function(data) {sap.ui.core.BusyIndicator.hide();},
									success 	: function(datavalue) {
											console.log("datavalue", datavalue);
											materialIssuedPrintData = datavalue;
											wipPrinted				= datavalue;
											if(datavalue.length>0){
											ServerResponse.setText("");
											materialIssuedModel.setData({
												rows 				: datavalue,
												materialIssuedCols  : materialIssuedCols
											});
											MaterialIssuedTable.setModel(materialIssuedModel);
											MaterialIssuedTable.bindAggregation("columns","/materialIssuedCols/colls",function(sId,oContext) {
												var textTV = new sap.ui.commons.TextView();
												var bindString = oContext.getProperty("BindingAttribute");
												return new sap.ui.table.Column(sId,{
													label 		   : "{ColumnName}",
													template 	   : textTV.bindText(bindString),
													sortProperty   : bindString,
													filterProperty : bindString
												});
											});
	
											MaterialIssuedTable.bindRows("/rows");
	
										}else{
											MaterialIssuedTable.unbindRows();
											stockMasterDataTable.unbindRows();
										}
									 }
							   });
						 }
						
						function masterIssuedBatchFilter(partName,batchNumber){
							var viewData 		= {};
							viewData.EntityName = "Weighing";
							viewData.Limit 		= 500;
							viewData.Cmd   		= "Filter";
							viewData.PartNumber = partName;
							if(batchNumber!=null, batchNumber!=""){
								viewData.Condition = [{
									ColumnName 	: "Status",
									Value 		: "ISSUED",
									ConType		:"and"
								},{ 
									ColumnName 	: "PartKey.PartName",
									Value 		: partName,
									ConType		:"and"
								},{
									ColumnName 	: "ReceivingBatchNumber",
									Value 		: batchNumber,
									ConType		:"and"
								}];
							}
							viewData.schemaName = schemaPackName;
							viewData.cdsName 	= cdsName;
									
							$.ajax({
									type 		: "POST",
									url 		: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
									contentType : "application/json",
									data 		: JSON.stringify(viewData),
									dataType 	: "json",
									beforeSend 	: function(data) {sap.ui.core.BusyIndicator.show(0);},
									complete 	: function(data) {sap.ui.core.BusyIndicator.hide();},
									success 	: function(datavalue) {
										console.log("datavalue-->", datavalue);
										if(!datavalue.length>0){
											printBtn.setEnabled(false);
										}else{
											printBtn.setEnabled(true);
										}
										materialIssuedPrintData = datavalue;
										wipPrinted				=datavalue;
										if(datavalue.length>0){
										ServerResponse.setText("");
										materialIssuedModel.setData({
											rows 				: datavalue,
											materialIssuedCols  : materialIssuedCols
										});
										MaterialIssuedTable.setModel(materialIssuedModel);
										MaterialIssuedTable.bindAggregation("columns","/materialIssuedCols/colls",function(sId,oContext) {
											var textTV = new sap.ui.commons.TextView();
											var bindString = oContext.getProperty("BindingAttribute");
											return new sap.ui.table.Column(sId,{
												label 			: "{ColumnName}",
												template 		: textTV.bindText(bindString),
												sortProperty 	: bindString,
												filterProperty  : bindString
											 });
										});
										MaterialIssuedTable.bindRows("/rows");
										}else{
										MaterialIssuedTable.unbindRows();
										
										}
									}
							});
						}
						
						var stockUserModel = new sap.ui.model.json.JSONModel();
						function loadMaterialMasterwithFilter(UnitNumber){
							var viewData 		= {};
							viewData.EntityName = "MaterialMaster";
							viewData.Limit 		= 500;
							viewData.Cmd   		= "Filter";
							viewData.PartNumber = UnitNumber;
							viewData.schemaName = schemaPackName;
							viewData.cdsName 	= cdsName;
							
							$.ajax({
									type 		: "POST",
									url 		: "/"+schemaPackName+"/xsds/shopfloor/IncomingStockDetails.xsjs",
									contentType : "application/json",
									data 		: JSON.stringify(viewData),
									dataType 	: "json",
									beforeSend 	: function(data) {sap.ui.core.BusyIndicator.show(0);},
									complete 	: function(data) {sap.ui.core.BusyIndicator.hide();},
									success 	: function(datavalue) {
										materialPrintData 		= datavalue;
										materialStockdatavalue  = datavalue;
										MaterialPresentvalue    = datavalue;
										wipPrint = datavalue;
										console.log("jeeva",wipPrint);
										if(datavalue.length>0){
											ServerResponse.setText("");
											stockUserModel.setData({
											rows 		: datavalue,
											stockCols 	: stockCols
											});
										stockMasterDataTable.setModel(stockUserModel);
										stockMasterDataTable.bindAggregation("columns","/stockCols/cols",function(sId,oContext) {
					 						var textTV 		= new sap.ui.commons.TextView();
											var bindString  = oContext.getProperty("BindingAttribute");
											return new sap.ui.table.Column(sId,{
												label 		   : "{ColumnName}",
												template 	   : textTV.bindText(bindString),
												sortProperty   : bindString,
												filterProperty : bindString
											});
										});

										stockMasterDataTable.bindRows("/rows");
										}else{
											ServerResponse.setText("No Part Found, Please Enter the Right Part");
											MaterialIssuedTable.unbindRows();
											stockMasterDataTable.unbindRows();
											printBtn.setEnabled(false);
											pdfButton.setEnabled(false); 
										}
									}
							  });
						 }	  
						
						function printRecords(){
								var materialIssuedData=wipPrinted;
								var wipData=materialIssuedData[0].PartKey.PartName;
								var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
								sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
								winprint = window.open("", "NGIMES", sOption);
								winprint.document.write("<html>");
								winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}@page { margin-top: 14px;}</style>");
								winprint.document.write("</head>");
								winprint.document.write("<body background=Lightblue>");
								winprint.document.write('<input type="button" value="PRINT PAGE" onclick=" this.style.visibility=\'hidden\';window.focus();window.print();return false" />');
								winprint.document.write('<center><h2 style="font-family:Arial;">Material Summary</h2></center>');
								winprint.document.write("<table ><tr><td><B>Part Name :</B></td><td><u>"+wipData+"</td></tr></u></table>"); 
								var materialData = materialPrintData;
							    if(materialData!=null){
								var table1 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
			            				"<tr><h3>Material Summary</h3></tr>"
										+ "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >"
										+ "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Part Name</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PO Number</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Receiving BatchNumber</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ActualQuantity</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ReceivedQuantity</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>AvailableQuantity</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>RejectedQuantity</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LossQuantity</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>SupplierName</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>TransporterName</th>"
										+ 
										"</tr>";
								for (var i = 0; i < materialData.length; i++) {
									if(materialData[i].LossQuantity!=null && materialData[i].LossQuantity!=undefined){
							    		 Loss=materialData[i].LossQuantity
						            	 }else{
						            		 Loss="";
						            	 }
									if(materialData[i].PONumber!=null && materialData[i].PONumber!=undefined){
										PO_Number=materialData[i].PONumber
						            	 }else{
						            		 PO_Number="";
						            	 }
									if(materialData[i].BatchNumber!=null && materialData[i].BatchNumber!=undefined){
										Batch_Number=materialData[i].BatchNumber
						            	 }else{
						            		 Batch_Number="";
						            	 }
									if(materialData[i].ActualQuantity!=null && materialData[i].ActualQuantity!=undefined){
										Actual_Quantity=materialData[i].ActualQuantity
						            	 }else{
						            		 Actual_Quantity="";
						            	 }
									if(materialData[i].ReceivedQuantity!=null && materialData[i].ReceivedQuantity!=undefined){
										Received_Quantity=materialData[i].ReceivedQuantity
						            	 }else{
						            		 Received_Quantity="";
						            	 }
									if(materialData[i].TotalQuantity!=null && materialData[i].TotalQuantity!=undefined){
										Total_Quantity=materialData[i].TotalQuantity
						            	 }else{
						            		 Total_Quantity="";
						            	 }
									if(materialData[i].RejectedQuantity!=null && materialData[i].RejectedQuantity!=undefined){
										Rejected_Quantity=materialData[i].RejectedQuantity
						            	 }else{
						            		 Rejected_Quantity="";
						            	 }
									if(materialData[i].SupplierName!=null && materialData[i].SupplierName!=undefined){
										Supplier_Name=materialData[i].SupplierName
						            	 }else{
						            		 Supplier_Name="";
						            	 }
									if(materialData[i].TransporterName!=null && materialData[i].TransporterName!=undefined){
										Transporter_Name=materialData[i].TransporterName
						            	 }else{
						            		 Transporter_Name="";
						            	 }
									if(materialData[i].PartNumber!=null && materialData[i].PartNumber!=undefined){
										Part_Number=materialData[i].PartNumber
						            	 }else{
						            		 Part_Number="";
						            	 }
									table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (i + 1)
											+ "</td>"
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Part_Number)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (PO_Number)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ ( Batch_Number)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Actual_Quantity)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Received_Quantity)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Total_Quantity)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Rejected_Quantity)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Loss)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Supplier_Name)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Transporter_Name) + '</td>' +
											'</tr>';
	
											'</tr>';
	
								}
								winprint.document.write(table1);
								winprint.document.write('</table>');
								winprint.document.write("<table ><tr><td><B>Batch Number :</B></td><td><u>"+batchNumber+"</td></tr></u></table>");
								var materialIssuedData = materialIssuedPrintData;
								console.log('materialIssuedDatatable',materialIssuedData);
								if(materialIssuedData!=null){
								var table = "<h3>Material Issued Summary</h3>"
										+ "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >"
										+ "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Part Name</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Batch Number</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Receiving Batch Number</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>IngredientName</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Recommended Weight</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Actual Weight</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Gross Weight</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Tare Weight</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>"
										+ 
										"</tr>";
	
								for (var i = 0; i < materialIssuedData.length; i++) {
									 if(materialIssuedData[i].BatchNo!=null && materialIssuedData[i].BatchNo!=undefined){
										 Batch_No=materialIssuedData[i].BatchNo
						            	 }else{
						            		 Batch_No="";
						            	 }
									 if(materialIssuedData[i].ReceivingBatchNumber!=null && materialIssuedData[i].ReceivingBatchNumber!=undefined){
										 Receiving_BatchNumber=materialIssuedData[i].ReceivingBatchNumber
						            	 }else{
						            		 Receiving_BatchNumber="";
						            	 }
									 if(materialIssuedData[i].IngredientName!=null && materialIssuedData[i].IngredientName!=undefined){
										 Ingredient_Name=materialIssuedData[i].IngredientName
						            	 }else{
						            		 Ingredient_Name="";
						            	 }
									 if(materialIssuedData[i].RecommendedWeight!=null && materialIssuedData[i].RecommendedWeight!=undefined){
										 Recommended_Weight=materialIssuedData[i].RecommendedWeight
						            	 }else{
						            		 Recommended_Weight="";
						            	 }
									 if(materialIssuedData[i].ActualWeight!=null && materialIssuedData[i].ActualWeight!=undefined){
										 Actual_Weight=materialIssuedData[i].ActualWeight
						            	 }else{
						            		 Actual_Weight="";
						            	 }
									 if(materialIssuedData[i].GrossWeight!=null && materialIssuedData[i].GrossWeight!=undefined){
										 Gross_Weight=materialIssuedData[i].GrossWeight
						            	 }else{
						            		 Gross_Weight="";
						            	 }
									 if(materialIssuedData[i].TareWeight!=null && materialIssuedData[i].TareWeight!=undefined){
										 Tare_Weight=materialIssuedData[i].TareWeight
						            	 }else{
						            		 Tare_Weight="";
						            	 }
									 if(materialIssuedData[i].EquipmentName!=null && materialIssuedData[i].EquipmentName!=undefined){
										 Equipment_Name=materialIssuedData[i].EquipmentName
						            	 }else{
						            		 Equipment_Name="";
						            	 }
									 if(materialIssuedData[i].Status!=null && materialIssuedData[i].Status!=undefined){
									 Status_Data=materialIssuedData[i].Status
					            	 }else{
					            		 Status_Data="";
					            	 }
									if(materialIssuedData[i].PartKey.PartName!=null && materialIssuedData[i].PartKey.PartName!=undefined){
									 Part_Name=materialIssuedData[i].PartKey.PartName
					            	 }else{
					            		 Part_Name="";
					            	 }
									table += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (i + 1)
											+ "</td>"
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Part_Name)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Batch_No)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Receiving_BatchNumber)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Ingredient_Name)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Recommended_Weight)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Actual_Weight)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Gross_Weight)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Tare_Weight)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Equipment_Name)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Status_Data) + '</td>' +
	
											'</tr>';
								   }
								}
								winprint.document.write(table);
								winprint.document.write('</table>');
								winprint.document.write('</body></html>');
								winprint.window.stop();
	
							    } 
						}
						
						function  printStockRecords(){
								var materialData=wipPrint;
								var wipData=materialData[0].PartNumber;
								var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
								sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
								winprint = window.open("", "NGIMES", sOption);
								winprint.document.write("<html>");
								winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}@page { margin-top: 14px;}</style>");
								winprint.document.write("</head>");
								winprint.document.write("<body background=Lightblue>");
								winprint.document.write('<input type="button" value="PRINT PAGE" onclick=" this.style.visibility=\'hidden\';window.focus();window.print();return false" />');
								winprint.document.write('<center><h2 style="font-family:Arial;">Material Summary</h2></center>');
								if(oSearch.getValue()!=''){
								winprint.document.write("<table ><tr><td><B>Part Name :</B></td><td><u>"+wipData+"</td></tr></u></table>");					
								} 
								var materialData = materialStockdatavalue;
								if(materialData!=null){
								var table1 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
			            				"<tr><h3>Material Summary</h3></tr>"
										+ "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >"
										+ "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Part Name</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PO Number</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Receiving BatchNumber</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ActualQuantity</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ReceivedQuantity</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>AvailableQuantity</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>RejectedQuantity</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LossQuantity</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>SupplierName</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>TransporterName</th>"
										+ 
										"</tr>";
								for (var i = 0; i < materialData.length; i++) {
									if(materialData[i].LossQuantity!=null && materialData[i].LossQuantity!=undefined){
							    		 Loss=materialData[i].LossQuantity
						            }else{
						            		 Loss="";
						            }
									if(materialData[i].PONumber!=null && materialData[i].PONumber!=undefined){
										 PO_Number=materialData[i].PONumber
						            }else{
						            	 PO_Number="";
						            }
									if(materialData[i].BatchNumber!=null && materialData[i].BatchNumber!=undefined){
										Batch_Number=materialData[i].BatchNumber
						            }else{
						            	Batch_Number="";
						            }
									if(materialData[i].ActualQuantity!=null && materialData[i].ActualQuantity!=undefined){
										Actual_Quantity=materialData[i].ActualQuantity
						            }else{
						            	Actual_Quantity=""; 
						            }
									if(materialData[i].ReceivedQuantity!=null && materialData[i].ReceivedQuantity!=undefined){
										Received_Quantity=materialData[i].ReceivedQuantity
						            }else{
						            	Received_Quantity="";
						            }
									if(materialData[i].TotalQuantity!=null && materialData[i].TotalQuantity!=undefined){
										Total_Quantity=materialData[i].TotalQuantity
						            }else{
						            	Total_Quantity="";
						            }
									if(materialData[i].RejectedQuantity!=null && materialData[i].RejectedQuantity!=undefined){
										Rejected_Quantity=materialData[i].RejectedQuantity
						            }else{
						            	Rejected_Quantity="";
						            }
									if(materialData[i].SupplierName!=null && materialData[i].SupplierName!=undefined){
										Supplier_Name=materialData[i].SupplierName
						            }else{
						                Supplier_Name="";
						            }
									if(materialData[i].TransporterName!=null && materialData[i].TransporterName!=undefined){
										Transporter_Name=materialData[i].TransporterName
						            }else{
						            	Transporter_Name="";
						            }
									if(materialData[i].PartNumber!=null && materialData[i].PartNumber!=undefined){
										Part_Number=materialData[i].PartNumber
						            }else{
						            	Part_Number="";
						            }
									table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (i + 1)
											+ "</td>"
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Part_Number)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (PO_Number)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ ( Batch_Number)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Actual_Quantity)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Received_Quantity)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Total_Quantity)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Rejected_Quantity)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Loss)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Supplier_Name)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (Transporter_Name) + '</td>' +
	
											'</tr>';
	
								}
								winprint.document.write('</table>');
								winprint.document.write(table1);
								winprint.document.write('</body></html>');
								winprint.window.stop();
	
								}
						
						}
						//present data print
						function presentRecord(){
								var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
								sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
								winprint = window.open("", "NGIMES", sOption);
								winprint.document.write("<html>");
								winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}@page { margin-top: 14px;}</style>");
								winprint.document.write("</head>");
								winprint.document.write("<body background=Lightblue>");
								winprint.document.write('<input type="button" value="PRINT PAGE" onclick=" this.style.visibility=\'hidden\';window.focus();window.print();return false" />');
								winprint.document.write('<center><h2 style="font-family:Arial;">Material Summary</h2></center>');
								var materialPresentData = MaterialPresentvalue;
								if(materialPresentData!=null){
								var table1 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
			            				"<tr><h3>Material Summary</h3></tr>"
										+ "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >"
										+ "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Part Name</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PO Number</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Receiving BatchNumber</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ActualQuantity</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ReceivedQuantity</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>AvailableQuantity</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>RejectedQuantity</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LossQuantity</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>SupplierName</th>"
										+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>TransporterName</th>"
										+ 
										"</tr>";
	
								for(var i = 0; i < materialPresentData.length; i++) {
									table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (i + 1)
											+ "</td>"
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (materialPresentData[i].PartNumber)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (materialPresentData[i].PONumber)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (materialPresentData[i].BatchNumber)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (materialPresentData[i].ActualQuantity)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (materialPresentData[i].ReceivedQuantity)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (materialPresentData[i].TotalQuantity)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (materialPresentData[i].RejectedQuantity)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (materialPresentData[i].LossQuantity)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (materialPresentData[i].SupplierName)
											+ '</td>'
											+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
											+ (materialPresentData[i].TransporterName) + '</td>' +
	
											'</tr>';
	
								}
								winprint.document.write('</table>');
								winprint.document.write(table1);
								winprint.document.write('</body></html>');
								winprint.window.stop();
	
								}
						}
												               					
						layout.createRow(unitNumberLabel,oSearch,"",refreshBtn,printBtn,pdfButton);
						serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseMLC.setColSpan(7);
						serverResponseMLC.addContent(ServerResponse);
						layout.createRow(serverResponseMLC);
						var bold = sap.ui.commons.LabelDesign.Bold;
						var OperationLabel  =  new sap.ui.commons.Label({
							text 	: "",
							design 	: bold,
							width 	: '1280px',
						});				
						OperationLabel.addStyleClass('blue'); 
						OperationLabel.setText("**********************************************************************************************************************************************************************************************************************************************************************************************************");
						var panel = new sap.ui.commons.Panel();
						panel.setTitle(new sap.ui.core.Title({text : "Material Summary"}));						
						panel.removeAllContent();
						panel.addContent(stockMasterDataTable);
						serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseDT.setColSpan(10);
						serverResponseDT.addContent(panel);
						serverResponseDT.addContent(OperationLabel);
						var panel1 = new sap.ui.commons.Panel();
						panel1.setTitle(new sap.ui.core.Title({text : "Material Issued Summary"}));						
						panel1.removeAllContent();
						panel1.addContent(MaterialIssuedTable);
						serverResponseDT1 = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseDT1.setColSpan(10);
						serverResponseDT1.addContent(panel1);
						layout.createRow(serverResponseDT);
						layout.createRow(serverResponseDT1);
						return layout;
			}
});


