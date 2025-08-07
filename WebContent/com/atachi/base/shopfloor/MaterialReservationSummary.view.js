sap.ui.jsview("com.atachi.base.shopfloor.MaterialReservationSummary",{
					getControllerName : function(){
						return "com.atachi.base.shopfloor.MaterialReservationSummary";
					},
					createContent : function(oController) 
					{
						console.log('Screen MaterialReservationSummary.view');
						var materialCols = {
							"cols" : [{
								"ColumnName" 			: "Plan Order Number",
								"BindingAttribute" 		: "PlanOrderNumber",
								"width"					: "100px"
							}, {
								"ColumnName" 			: "Product Part",
								"BindingAttribute" 		: "PARTNAME",
								"width"					: "100px"
							}, {
								"ColumnName" 			: "Semi Finished Part",
								"BindingAttribute" 		: "SFGPARTNAME",
								"width"					: "130px"
							}, {
								"ColumnName" 			: "Description",
								"BindingAttribute" 		: "Description",
								"width"					: "100px"
							}, {
								"ColumnName" 			: "Quantity",
								"BindingAttribute" 		: "Quantity",
								"width"					: "100px"
							}, {
								"ColumnName" 			: "ManufacturingDate",
								"BindingAttribute" 		: "ManufacturingDate",
								"width"					: "100px"
							}, {
								"ColumnName" 			: "Shift",
								"BindingAttribute" 		: "Shift",
								"width"					: "100px"
							}, {
								"ColumnName" 			: "Factory",
								"BindingAttribute" 		: "FACTORYNAME",
								"width"					: "100px"
							}, {
								"ColumnName" 			: "Customer",
								"BindingAttribute" 		: "CUSTOMERNAME",
								"width"					: "100px"
							}, {
								"ColumnName" 			: "Status",
								"BindingAttribute" 		: "Status",
								"width"					: "100px"
							}]
						};
						var printSelectedMaterialData		={};
						var printSelectedMaterialDataflag	=false;
						var materialReservationCols = {
							"cols" :[{
									"ColumnName" 		: "Product Part",
									"BindingAttribute" 	: "PARTNAME",
									"width"				: "100px"
							},{
									"ColumnName" 		: "Quantity",
									"BindingAttribute" 	: "QTYSUM",
									"width"				: "100px"
							}]
						};
						var productTemp			=	[];
						var SFProductTemp		=	[];
						var productPart			=	[];
						var SFProductPart		=	[];
						var buttonClicked 		= 	'';
						var startDateRtn 		= 	'';
						var endDateRtn 			= 	'';
						
						var layout = new sap.ui.commons.layout.MatrixLayout({
							layoutFixed : true,
							width 		: '1070px',
							widths 		: ['110px', '190px', '110px', '190px','100px', '150px']
						});
				
						var lossQtyFlag 		= false;
						var receivingQtyFlag 	= false;
						var batchNumberflag 	= false;
						var poNumberFlag 		= false;
						var actualQtyFlag 		= false;
						var selectedPartVar		= '';
						var selectedSuplrVar 	= '';
						var MRSEndDate 			= null;
						var MRSStartDate 		= null;
						
						var materialMasterDataTable = new sap.ui.table.DataTable({
							visibleRowCount : 6,
							selectionMode 	: sap.ui.table.SelectionMode.Single
						});
						materialMasterDataTable.setWidth("1250px");
						var materialReservationTable = new sap.ui.table.DataTable({
							visibleRowCount : 6,
							selectionMode 	: sap.ui.table.SelectionMode.Single
						});
						materialReservationTable.setWidth("1000px");
						var materialReservationModel = new sap.ui.model.json.JSONModel();
						var materialUserModel = new sap.ui.model.json.JSONModel();
						var transporterNameLabel = new sap.ui.commons.Label({
							text : "Transporter Name:"
						});
						var transporterCombo = new sap.ui.commons.DropdownBox({
							maxPopupItems : 8
						});
						var batchNumberLabel = new sap.ui.commons.Label({
							text : "Receiving Batch Number:"
						});
						var batchNumbertxt = new sap.ui.commons.TextField({
							editable : false,
						});
				
						recievedDateLabel = new sap.ui.commons.Label({
							text 	 : "Received Date:",
							labelFor : "receivedDatePicker"
						});
				
					// Manufactured date.
						fromDateLable = new sap.ui.commons.Label({
							text     : "From Date:",
							labelFor : "MRSStartDate"
						});
						var datePickerFlage =false;
						var endDatePickerFlage =false;
						var oModel = new sap.ui.model.json.JSONModel();
						sap.ui.getCore().setModel(oModel);
						var StartDateValidation = new Date();
						StartDateValidation.setDate(StartDateValidation.getDate());
						MRSStartDate=new sap.ui.commons.DatePicker({
								width 	      : "10em",
								value  	      : {
									path    : "/dateValue1",
									readonly:"true",
									type    : new sap.ui.model.type.Date({pattern: "MMM dd, yyyy"},
											{maximum:StartDateValidation}
									)
								}
							}).setTooltip("Select Start Date");
						
					// Expiration date.
						toDateLable = new sap.ui.commons.Label({
							text     : "To Date:",
							labelFor : "MRSEndDate"
						});
						
						MRSEndDate = new sap.ui.commons.DatePicker({
							width			: "10em",
							value			: {
								path	: "/dateValue2",
								readonly:"true",
								type	: new sap.ui.model.type.Date({pattern: "MMM dd, yyyy"
									},
									{maximum:StartDateValidation}
								)
							}
						}).setTooltip("Select End Date");
						
						var processMaterialButton = new sap.ui.commons.Button({
							text 	: "Search",
							press 	: function(){
								materialReservationTable.clearSelection();
								materialMasterDataTable.destroyColumns();
								materialReservationTable.destroyColumns();
								selectedPartVar = '';
								clearallFields();
								dateByCall();
								if((new Date(MRSEndDate.getValue()).getTime()<(new Date(MRSStartDate.getValue()).getTime()))){
									mbox("ERROR","Date","Select Valid Date Format");
								}else{
									buttonClicked = "Search";
									materialReservation();
								}
							}
						});
						
						var refreshButton = new sap.ui.commons.Button({
							text 	: "Refresh",
							press 	: function(){
								materialReservationTable.clearSelection();
								materialMasterDataTable.destroyColumns();
								materialReservationTable.destroyColumns();
								MRSStartDate.setValue('');
								MRSEndDate.setValue('');
								startDateRtn = '';
								endDateRtn = '';
								clearallFields();
								buttonClicked = "Refresh";
								materialReservation();
								printSelectedMaterialDataflag=false;
								ReservationPrintData = null;
							}
					    });
						
						var printMaterialButton = new sap.ui.commons.Button({
							text 	: "Print",
							press 	: printStock
						});
				
						var ServerResponse = new sap.ui.commons.TextView({
							design : sap.ui.commons.TextViewDesign.H5
						});
				
						function removingDuplicates(arr){
							var tmp = [];
							for(var i = 0; i < arr.length; i++){
								if(tmp.indexOf(arr[i]) == -1){
								tmp.push(arr[i]);
								}
							}
							return tmp;
						}
				
						var partMasterKey = null;
						
						materialReservationTable.attachRowSelect(function(event) {
							var rowIndex = event.getParameter("rowContext");
							selectedPartVar = '';
							selectedPartVar = materialReservationModel.getProperty("PARTNAME", rowIndex);
							var selectedQtyVar = materialReservationModel.getProperty("QTYSUM", rowIndex);
							printSelectedMaterialData.PARTNAME = selectedPartVar;
							printSelectedMaterialData.QTYSUM = selectedQtyVar;
							
							printSelectedMaterialDataflag=true;
							console.log("Selected row in materialReservationTable:",selectedPartVar);
							dateByCall();
							loadMaterialMaster();
						});
				
						var materialPrintData = null;
						var ReservationPrintData = null;
						function loadMaterialMaster() {
									
								if(selectedPartVar!=null && selectedPartVar!=undefined && selectedPartVar!=''){	
									ServerResponse.setText("");
									var viewData = {};
									viewData.EntityName 		= "PlanOrder";
									viewData.startDateRtn 		= startDateRtn;
									viewData.endDateRtn			= endDateRtn;
									viewData.selectedPartVar 	= selectedPartVar;
									console.log('startDateRtn: ',startDateRtn);
									console.log('endDateRtn: ',endDateRtn);
									viewData.Limit			    = 500;
									viewData.Zone               = ACTIVE_CONFIGURATION_OBJ.TimeZone;
									viewData.schemaName         = schemaPackName;
									viewData.cdsName            = cdsName;
									$.ajax({
											type 		: "POST",
											url 		: "/"+schemaPackName+"/xsds/shopfloor/materialReservation.xsjs",
											contentType : "application/json",
											data 		: JSON.stringify(viewData),
											dataType 	: "json",
											beforeSend 	: function(data) {sap.ui.core.BusyIndicator.show(0);},
											complete 	: function(data) {sap.ui.core.BusyIndicator.hide();},
											success 	: function(datavalue) {
												console.log("In success datavalue", datavalue);
												ReservationPrintData = datavalue;
												materialUserModel.setData({
													rows 			: datavalue,
													materialCols 	: materialCols
												});
												materialMasterDataTable.setModel(materialUserModel);
												materialMasterDataTable.bindAggregation("columns","/materialCols/cols",
																function(sId,oContext) {
																	var textTV = new sap.ui.commons.TextView();
																	var bindString = oContext.getProperty("BindingAttribute");
																	return new sap.ui.table.Column(sId,
																	{
																		label 			: "{ColumnName}",
																		template 		: textTV.bindText(bindString),
																		sortProperty 	: bindString,
																		filterProperty 	: bindString
																	});
																});
									
												materialMasterDataTable.bindRows("/rows");
									
											},error : function(response) {
												console.log("Request Failed==>",response);
												if (response.responseText.indexOf('<html>') == -1)
													ServerResponse.setText(JSON.stringify(response.responseText));
												else
													ServerResponse.setText("Invalid Service Name");
											}
								      });
								}
						 }
						
						function inputFields(){
							 if (!datePickerFlage){
								 MRSStartDate.setValueState(sap.ui.core.ValueState.Error);
								 mbox("ERROR","Date","Select Valid Date");
								 return false;
							 }else if(!endDatePickerFlage){
								 MRSEndDate.setValueState(sap.ui.core.ValueState.Error);
								 mbox("ERROR","Date","Select Valid Date");
								 return false;
							  }
							 else{
								 return true
							  }
						}
						function verifyInputField()
						{
							var specificationFlag=true;
							var currentdate = new Date();
							if(MRSStartDate.getValue()!=null && MRSStartDate.getValue()!=undefined && MRSStartDate.getValue()!='' &&
									MRSEndDate.getValue()!=null && MRSEndDate.getValue()!=undefined && MRSEndDate.getValue()!=''){
								
								var startday 		= MRSStartDate.getValue().split(" ");
								var sday 			= startday[1].split(",");
								var startMonthVal	= startday[0];
								var startdayVal 	= sday[0];
								var startYearVal 	= startday[2];
								
								console.log("startMonthVal-",startMonthVal);
								console.log("startdayVal-",startdayVal);
								console.log("startYearVal-",startYearVal);
								
								var endday = MRSEndDate.getValue().split(" ");
								var eday = endday[1].split(",");
								var endMonthVal = endday[0];
								var enddayVal = eday[0];
								var endYearVal = endday[2];
								console.log("endMonthVal-",endMonthVal);
								console.log("enddayVal-",enddayVal);
								console.log("endYearVal-",endYearVal);
								
								if(startYearVal <= endYearVal)
								{
									if(findMonthVal(startMonthVal)<=findMonthVal(endMonthVal)){
										if(startdayVal<=enddayVal){
											return true;
										}else{
											mbox("ERROR","Date","Select Valid Date Format");
											return false;
										}
									 }else{
											mbox("ERROR","Date","Select Valid Date Format");
											return false;
									}
								}else{
											mbox("ERROR","Date","Select Valid Date Format");
											return false;
								}
								
							}else{
											return true;
							}
						}
						function findMonthVal(MonthVal){
								var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
								                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
								
								for(var i=0;i<monthNames.length;i++){
									
									if(MonthVal == monthNames[i]){
										return i;
									}
								}
							
							
						}
						function materialReservation() {
							
								if(inputFields){
										ServerResponse.setText("");
										var viewData = {};
										viewData.EntityName = "PlanOrder";
										if(buttonClicked!=null && buttonClicked!=undefined && buttonClicked!='' && buttonClicked == 'Refresh'){
											viewData.startDateRtn = '';
											viewData.endDateRtn = '';
										}else{
											viewData.startDateRtn = startDateRtn;
											viewData.endDateRtn = endDateRtn;
										}
									console.log('startDateRtn: ',startDateRtn);
									console.log('endDateRtn: ',endDateRtn);
									viewData.Limit 		= 500;
									viewData.schemaName = schemaPackName;
									viewData.cdsName 	= cdsName;
									$.ajax({
											type 		: "POST",
											url 		: "/"+schemaPackName+"/xsds/shopfloor/materialReservation.xsjs",
											contentType : "application/json",
											data 		: JSON.stringify(viewData),
											dataType 	: "json",
											beforeSend 	: function(data) {sap.ui.core.BusyIndicator.show(0);},
											complete 	: function(data) {sap.ui.core.BusyIndicator.hide();},
											success 	: function(datavalue) {
												console.log("In success datavalue", datavalue);
												materialPrintData = datavalue;
												materialReservationModel.setData({
													rows : datavalue,
													materialReservationCols : materialReservationCols
												});
												materialReservationTable.setModel(materialReservationModel);
												materialReservationTable.bindAggregation("columns","/materialReservationCols/cols",function(sId,oContext) {
													var textTV = new sap.ui.commons.TextView();
													var bindString = oContext.getProperty("BindingAttribute");
													return new sap.ui.table.Column(sId,
													{
														label 		   : "{ColumnName}",
														template 	   : textTV.bindText(bindString),
														sortProperty   : bindString,
														filterProperty : bindString
													});
												});
									
												materialReservationTable.bindRows("/rows");
									
											},error : function(response) {
												console.log("Request Failed==>",response);
												if (response.responseText.indexOf('<html>') == -1)
													ServerResponse.setText(JSON.stringify(response.responseText));
												else
													ServerResponse.setText("Invalid Service Name");
											}
									});
							}else{
									ServerResponse.setText("Please Enter Respective Fields");
								}
					  }
					function clearallFields()
					{
						
							materialReservationTable.clearSelection();
							materialReservationTable.destroyColumns();
							materialReservationTable.destroyNoData();
							
							materialMasterDataTable.clearSelection();
							materialMasterDataTable.destroyColumns();
							materialMasterDataTable.destroyNoData();
					}
					function dateByCall() {
					
							var startDate = "";
							var endDate = "";
							
							startDate = MRSStartDate.getValue();
							console.log("startDate is......"+startDate);
							endDate = MRSEndDate.getValue();
							console.log("endDate is......."+endDate);
							console.log("startdate in dateByCall",startDate);
							console.log("enddate in dateByCall",endDate);
							
							startDateRtn = '';
							endDateRtn = '';
							startDateRtn = startDate;
							endDateRtn = endDate;
							console.log("after startdate",startDateRtn);
							console.log("after enddate",endDateRtn);
						
					}
				
					function printStock() {
				
							var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
							sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
							winprint = window.open("", "NGIMES", sOption);
							winprint.document.write("<html>");
							winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}@page { margin-top: 14px;}</style>");
							winprint.document.write("</head>");
							winprint.document.write("<body background=Lightblue>");
							winprint.document.write('<input type="button" value="PRINT PAGE" onclick=" this.style.visibility=\'hidden\';window.focus();window.print();return false" />');
							winprint.document.write('<center><h2 style="font-family:Arial;">Material Stock Report</h2></center>');
							var materialData = materialPrintData;
							var printRsrvaData = ReservationPrintData;
							var table2 ='';
							var table1 = "<h3>Material Reservation</h3>"
									+ "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >"
									+ "<tr> <th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>"
									+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Product Part</th>"
									+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Quantity</th>"
									+ "</tr>";
							if(printSelectedMaterialDataflag){
								
								table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"
									+ (1)
									+ "</td>"
									+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
									+ (printSelectedMaterialData.PARTNAME)
									+ '</td>'
									+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
									+ (printSelectedMaterialData.QTYSUM)
									+ '</td>'
									+ '</tr>';
							}else{
							for (var i = 0; i < materialData.length; i++) {
								table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"
										+ (i + 1)
										+ "</td>"
										+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
										+ (materialData[i].PARTNAME)
										+ '</td>'
										+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
										+ (materialData[i].QTYSUM)
										+ '</td>'
										+ '</tr>';
							}
							}
							table1 += "<tr> </tr></table>";
							var table3 ="<table 'width='100%'>";
							for (var j = 0; j < 2; j++) {
							table3 += "<tr><td> </td>"
									+ "<td> </td>"
									+ "<td> </td>"
									+ "</tr>";
							}
						
							table3 += "</table>";
							if(printRsrvaData!=null && printRsrvaData!=undefined && printRsrvaData!=''){
							
							var table2 = "<h3>Material Reservation Summary</h3>"
									+ "<table style='border-collapse:collapse; border:2px solid black;'width='150%' >"
									+ "<th style='border : 2px solid black;padding: 2px;text-align: left;'>S.No</th>"
									+ "<th style='border : 2px solid black;padding: 3px;text-align: left;'>Plan Order Number</th>"
									+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Product Part</th>"
									+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>SemiFinished Part</th>"
									+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Description</th>"
									+ "<th style='border : 2px solid black;padding: 3px;text-align: left;'>Quantity</th>"
									+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Manufacturing Date</th>"
									+ "<th style='border : 2px solid black;padding: 3px;text-align: left;'>Shift</th>"
									+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Factory</th>"
									+ "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Customer</th>"
									+ "<th style='border : 2px solid black;padding: 3px;text-align: left;'>Status</th>"
									+ "</tr>";
				
							for (var i = 0; i < printRsrvaData.length; i++) {
								if(printRsrvaData[i].PlanOrderNumber!=null && printRsrvaData[i].PlanOrderNumber!=undefined){
									PlanOrder_Number=printRsrvaData[i].PlanOrderNumber
					            	 }else{
					            		 PlanOrder_Number="";
					            	 }
								if(printRsrvaData[i].PARTNAME!=null && printRsrvaData[i].PARTNAME!=undefined){
									PART_NAME=printRsrvaData[i].PARTNAME
					            	 }else{
					            		 PART_NAME="";
					            	 }
								if(printRsrvaData[i].SFGPARTNAME!=null && printRsrvaData[i].SFGPARTNAME!=undefined){
									SFGPART_NAME=printRsrvaData[i].SFGPARTNAME
					            	 }else{
					            		 SFGPART_NAME="";
					            	 }
								if(printRsrvaData[i].Description!=null && printRsrvaData[i].Description!=undefined){
									Description_Data=printRsrvaData[i].Description
					            	 }else{
					            		 Description_Data="";
					            	 }
								if(printRsrvaData[i].Quantity!=null && printRsrvaData[i].Quantity!=undefined){
									Quantity_Data=printRsrvaData[i].Quantity
					            	 }else{
					            		 Quantity_Data="";
					            	 }
								if(printRsrvaData[i].ManufacturingDate!=null && printRsrvaData[i].ManufacturingDate!=undefined){
									Manufacturing_Date=printRsrvaData[i].ManufacturingDate
					            	 }else{
					            		 Manufacturing_Date="";
					            	 }
								if(printRsrvaData[i].Shift!=null && printRsrvaData[i].Shift!=undefined){
									Shift_Data=printRsrvaData[i].Shift
					            	 }else{
					            		 Shift_Data="";
					            	 }
								if(printRsrvaData[i].FACTORYNAME!=null && printRsrvaData[i].FACTORYNAME!=undefined){
									FACTORY_NAME=printRsrvaData[i].FACTORYNAME
					            	 }else{
					            		 FACTORY_NAME="";
					            	 }
								if(printRsrvaData[i].CUSTOMERNAME!=null && printRsrvaData[i].CUSTOMERNAME!=undefined){
									CUSTOMER_NAME=printRsrvaData[i].CUSTOMERNAME
					            	 }else{
					            		 CUSTOMER_NAME="";
					            	 }
								if(printRsrvaData[i].Status!=null && printRsrvaData[i].Status!=undefined){
									Status_Data=printRsrvaData[i].Status
					            	 }else{
					            		 Status_Data="";
					            	 }
								table2 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"
										+ (i + 1)
										+ "</td>"
										+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
										+ (PlanOrder_Number)
										+ '</td>'
										+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
										+ (PART_NAME)
										+ '</td>'
										+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
										+ (SFGPART_NAME)
										+ '</td>'
										+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
										+ (Description_Data)
										+ '</td>'
										+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
										+ (Quantity_Data)
										+ '</td>'
										+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
										+ (Manufacturing_Date)
										+ '</td>'
										+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
										+ (Shift_Data)
										+ '</td>'
										+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
										+ (FACTORY_NAME)
										+ '</td>'
										+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
										+ (CUSTOMER_NAME)
										+ '</td>'
										+ "<td style='border : 2px solid black;padding: 5px;text-align: left;'>"
										+ (Status_Data)
										+ '</td>'
										+ '</tr>';
				
							}
							table2 += "</table>";
							}
							winprint.document.write(table1);
							winprint.document.write(table3);
							if(printRsrvaData!=null && printRsrvaData!=undefined && printRsrvaData!=''){
								winprint.document.write(table2);	
							}
							winprint.document.write('</body></html>');
							winprint.window.stop();
				
						}
						function updatePDFQuery(oper)
							{
								var param 			 = selectedPartVar;
								var viewData 		 = {};
								viewData.FormName	 = "Material Reservation Summary";
								viewData.QueryName   = "Material Reservation_Query";
								viewData.Operation   = oper;
								viewData.paramVar    = param;
								var startDate		 = MRSStartDate.getValue();
								var endDate 		 = MRSEndDate.getValue()
								viewData.dates		 =startDate+'_'+endDate;
								viewData.schemaName  = schemaPackName;
								viewData.cdsName 	 = cdsName;
								var problemUrl 		 = "/"+schemaPackName+"/xsds/shopfloor/PDFQueryUpdate.xsjs?";
								$.ajax({
									method 			: 'POST',
									url 			: problemUrl,
									contentType 	: "application/json",
									data 			: JSON.stringify(viewData),
									beforeSend 		: function(data) {sap.ui.core.BusyIndicator.show(0);},
									complete 		: function(data) {sap.ui.core.BusyIndicator.hide();},
									async			:false,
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
							
						}
						
						var pdfButton = new sap.ui.commons.Button({
							text : "Save As PDF",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : function(){
							if(materialReservationTable.getSelectedIndex()>-1)	{
								updatePDFQuery('reset');
								updatePDFQuery('update');
								var pdfData= 'Material Reservation Summary';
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
							}
						});
						
						clearallFields();
						layout.createRow("", "","","");
						layout.createRow(fromDateLable, MRSStartDate,toDateLable, MRSEndDate);
						layout.createRow("", "","","");
						layout.createRow(processMaterialButton,refreshButton,printMaterialButton,pdfButton);
						serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseMLC.setColSpan(7);
						serverResponseMLC.addContent(ServerResponse);
						layout.createRow(serverResponseMLC);
						var panel = new sap.ui.commons.Panel();
						panel.setTitle(new sap.ui.core.Title({
							text : "Material Reservation Summary"
						}));
						panel.removeAllContent();
						panel.addContent(materialMasterDataTable);
						serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseDT.setColSpan(7);
						serverResponseDT.addContent(panel);
						var MRSpanel = new sap.ui.commons.Panel();
						MRSpanel.setTitle(new sap.ui.core.Title({
							text : "Material Reservation"
						}));
						MRSpanel.removeAllContent();
						MRSpanel.addContent(materialReservationTable);
						MRSCell = new sap.ui.commons.layout.MatrixLayoutCell();
						MRSCell.setColSpan(7);
						MRSCell.addContent(MRSpanel);
						layout.createRow(MRSCell);
						layout.createRow(serverResponseDT);
						
						return layout;
					
					}
});