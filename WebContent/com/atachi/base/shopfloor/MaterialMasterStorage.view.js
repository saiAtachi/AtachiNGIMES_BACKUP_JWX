sap.ui.jsview("com.atachi.base.shopfloor.MaterialMasterStorage",{
				getControllerName : function() {
						return "com.atachi.base.shopfloor.MaterialMasterStorage";
				},
			createContent : function(oController) {
						var materialCols = {
							"cols" : [ {
								"ColumnName" 		: "PO Number",
								"BindingAttribute"  : "PONumber"
							}, {
								"ColumnName" 		: "Receiving Batch Number",
								"BindingAttribute"  : "BatchNumber"
							}, {
								"ColumnName" 		: "Part Name",
								"BindingAttribute" 	: "PartNumber"
							}, {
								"ColumnName" 		: "Part Revision",
								"BindingAttribute" 	: "PartRevision"
							}, {
								"ColumnName" 		: "QC Status",
								"BindingAttribute" 	: "QCStatus"
							}, {
								"ColumnName" 		: "UOM",
								"BindingAttribute" 	: "UOM"
							}, {
								"ColumnName" 		: "Actual Quantity",
								"BindingAttribute" 	: "ActualQuantity"
							}, {
								"ColumnName"	    : "Received Quantity",
								"BindingAttribute" 	: "ReceivedQuantity"
							},{
								"ColumnName" 		: "Approved Quantity",
								"BindingAttribute" 	: "ApprovedQuantity"
							},{
								"ColumnName" 		: "Rejected Quantity",
								"BindingAttribute" 	: "RejectedQuantity"
							},{
								"ColumnName" 		: "Consumed Quantity",
								"BindingAttribute" 	: "ConsumedQuantity"
							},{
								"ColumnName" 		: "Total Quantity",
								"BindingAttribute" 	: "TotalQuantity"
							}, {
								"ColumnName" 		: "Loss Quantity",
								"BindingAttribute"  : "LossQuantity"
							}, {
								"ColumnName" 		: "Loss Reason",
								"BindingAttribute" 	: "LossReason"
							}, {
								"ColumnName" 		: "Comment",
								"BindingAttribute" 	: "Comment"
							}, {
								"ColumnName" 		: "Supplier Name",
								"BindingAttribute" 	: "SupplierName"
							}, {
								"ColumnName" 		: "Transporter Name",
								"BindingAttribute" 	: "TransporterName"
							}, {
								"ColumnName" 		: "Manufacturer Name",
								"BindingAttribute" 	: "ManufacturerName"
							}, {
								"ColumnName" 		: "Manufactured Date",
								"BindingAttribute" 	: "ManufacturedDate"
							}, {
								"ColumnName" 		: "Received Date",
								"BindingAttribute" 	: "RecievedDate"
							}, {
								"ColumnName" 		: "Expiry Date",
								"BindingAttribute" 	: "ExpiryDate"
							},{
								"ColumnName" 		: "Approved/Rejected Date",
								"BindingAttribute" 	: "SampledDate"
							} 
							, {
								"ColumnName" 		: "Re Test Date",
								"BindingAttribute" 	: "ReSampleDate"
							}

							]
						};
						var layout = new sap.ui.commons.layout.MatrixLayout({
								layoutFixed : true,
								width 		: '1070px',
								widths 		: [ '120px', '210px', '150px', '210px','180px', '190px' ]
						});
						var lossQtyFlag 		= false;
						var receivingQtyFlag 	= false;
						var batchNumberflag 	= false;
						var poNumberFlag 		= false;
						var actualQtyFlag 		= false;
						var partIdComboFlag	    = false;
						var supplierComboFlag   = false;
						var transporterComboFlag= false;
						var manufacturerComboFlag=false;
						var lossReasontxtFlag   =false;
						
						
						var materialMasterDataTable = new sap.ui.table.DataTable({
							visibleRowCount : 6,
							selectionMode : sap.ui.table.SelectionMode.Single
						});
						materialMasterDataTable.setWidth("2000px");
						var partNumberLabel = new sap.ui.commons.Label({
								text : "Part Name:",
								required : true
						});
						var partIdCombo = new sap.ui.commons.DropdownBox({
							maxPopupItems : 8,
							change   : function() {
								var partIdComboFlag	= false;
								var currentValue = this.getValue();
								if (currentValue.trim() != "Select"){
									this.setValueState(sap.ui.core.ValueState.Success);
									partIdComboFlag = true;
								}
							}
						});
						
						
						function ValueSuccessInTextBox(){
							poNumbertxt.setValueState(sap.ui.core.ValueState.None);
							batchNumbertxt.setValueState(sap.ui.core.ValueState.None);
							actualQtytxt.setValueState(sap.ui.core.ValueState.None);
							receivingQtytxt.setValueState(sap.ui.core.ValueState.None);
							supplierCombo.setValueState(sap.ui.core.ValueState.None);
							transporterCombo.setValueState(sap.ui.core.ValueState.None);
							manufacturerCombo.setValueState(sap.ui.core.ValueState.None);
							manufacturedDatePicker.setValueState(sap.ui.core.ValueState.None);
							expiryDatePicker.setValueState(sap.ui.core.ValueState.None);
							recievedDatePicker.setValueState(sap.ui.core.ValueState.None);
							lossReasontxt.setValueState(sap.ui.core.ValueState.None);
						}
						 
						
						partIdCombo.attachChange(function() {
							 if(partIdCombo.getValue()=="Select"){
								 RefreshData();
								 ValueSuccessInTextBox();
								 ServerResponse.setText("");
							 }else{
								    ServerResponse.setText("");
								    materialMasterDataTable.clearSelection();
								    ValueSuccessInTextBox();
								    
								   var date  = new Date();
								   var day   = date.getDate();
								   var month =	date.getMonth()+1;
								   if(month<=9){
									   month = "0"+month;
								   }
								   var year	 =  date.getFullYear();
								   
								   var manufactDateValidation = year+"-"+month+"-"+day;
								    
								    manufacturedDatePicker.setValue(manufactDateValidation);
								    expiryDatePicker.setValue(manufactDateValidation);
								    recievedDatePicker.setValue(manufactDateValidation);
								   
							      
								    //loading for part
								 	var selectedPartName 	= partIdCombo.getValue().split("__");
									var oAttributeMapData 	= {};
									oAttributeMapData.EntityName = "Part";
									oAttributeMapData.Condition = [{
										ColumnName 	: "PartName",
										Value 		: selectedPartName[0]
									},{ 
										ColumnName 	: "PartRevision",
										Value 		: selectedPartName[1]
									}];
									oAttributeMapData.Projection = {
										UOM : true
									};
									oAttributeMapData.schemaName = schemaPackName;
									oAttributeMapData.cdsName = cdsName;
									
									$.ajax({
											type       : "POST",
											url        : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
											contentType: "application/json",
											data       : JSON.stringify(oAttributeMapData),
											dataType   : "json",
											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
											complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
											success    : function(data) {
												uomcombo.setValue(data[0].UOM);
											}
									    });
											poNumbertxt.setValue("");
											receivingQtytxt.setValue("");
											actualQtytxt.setValue("");
											lossQtytxt.setValue("");
											batchNumbertxt.setValue("");
							 }
						 });
						var uomLabel = new sap.ui.commons.Label({
								text : "UOM:"
						});
						var uomcombo = new sap.ui.commons.TextField({
								editable : false

						});
						var receivingQtyLabel = new sap.ui.commons.Label({
								text : "Receiving Quantity:",
								required : true
						});
						var receivingQtytxt = new sap.ui.commons.TextField({
							  editable : true,
							  change   : function() {
										 receivingQtyFlag = false;
										 var currentValue = this.getValue();
										 this.setValueState(sap.ui.core.ValueState.Error);
										 if (currentValue.trim() == "")
											mbox("ERROR","Receiving Quantity",	ValidationMessages.ATA_0016_EMPTY);
										 else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT))
											mbox("ERROR","Receiving Quantity",ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
											
										 else {
											this.setValueState(sap.ui.core.ValueState.Success);
											receivingQtyFlag = true;
										}
								}
						 });
 
						var actualQtyLabel = new sap.ui.commons.Label({
							text : "Actual Quantity:",
							required : true
						});
						var actualQtytxt = new sap.ui.commons.TextField({
								  editable : true,
								  change : function() {
										actualQtyFlag   = false;
										var currentValue = this.getValue();
										this.setValueState(sap.ui.core.ValueState.Error);
										if (currentValue.trim() == "")
											mbox("ERROR","Actual Quantity",ValidationMessages.ATA_0016_EMPTY);
										else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT))
											mbox("ERROR","Actual Quantity",ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
											
										else {
											this.setValueState(sap.ui.core.ValueState.Success);
											actualQtyFlag = true;
										}
									}
						  });

						var lossQtyLabel = new sap.ui.commons.Label({
							text : "Loss Quantity:" 
						});
						var lossQtytxt = new sap.ui.commons.TextField({
									editable : false,
									change   : function() {
										lossQtyFlag = false;
										var currentValue = this.getValue();
										this.setValueState(sap.ui.core.ValueState.Error);
										if (currentValue.trim() == "")
											mbox("ERROR","Loss Quantity",ValidationMessages.ATA_0016_EMPTY);
										else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT))
											mbox("ERROR","Loss Quantity",ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
										else if (parseFloat(currentValue) > parseFloat(receivingQtytxt.getValue()))
											mbox("ERROR", "Loss Quantity","Loss Quantity Must Be Less Than Receiving Quantity");
										else {
											this.setValueState(sap.ui.core.ValueState.Success);
											lossQtyFlag = true;
										}
									}
							});

						var lossDefectsLabel = new sap.ui.commons.Label({
							text : "Loss Reason:"
						});
						var lossDefectscombo = new sap.ui.commons.DropdownBox({
							maxPopupItems : 8
						});
						lossDefectscombo.setEditable(true);
						lossDefectscombo.setTooltip("Select Loss Reason");
						lossDefectscombo.attachChange(function() {
							var selectedReasonCode = lossDefectscombo.getValue();
								if (selectedReasonCode == "NA") {
									lossQtytxt.setEditable(false);
									lossQtytxt.setValue("");
									lossReasontxt.setValue("");
									lossReasontxt.setEditable(false);
							    } else {
							    var lossValue= parseFloat(actualQtytxt.getValue())-parseFloat( receivingQtytxt.getValue());
								lossQtytxt.setValue(lossValue);
								lossReasontxt.setEditable(true);
							  }		
						});

						var lossReasonLabel = new sap.ui.commons.Label({
							text : "Comment"
						});
						var lossReasontxt = new sap.ui.commons.TextArea({
							editable : false,
							change   : function() {
								var lossReasontxtFlag = false;
								var currentValue = this.getValue();
								if (currentValue.length > 500){
									this.setValueState(sap.ui.core.ValueState.Error);
									mbox("ERROR","Comment","Comment must be equal or less than 500 characters")
									return false;
								 }else{
									lossReasontxtFlag = true;
									this.setValueState(sap.ui.core.ValueState.Success);
								}
							}

						});
						
						

						var supplierNameLabel = new sap.ui.commons.Label({
							text : "Supplier Name:",
							required : true
						});
						var supplierCombo = new sap.ui.commons.DropdownBox({
							maxPopupItems : 8,
							change   : function() {
								var supplierComboFlag	= false;
								var currentValue = this.getValue();
								if (currentValue.trim()!= "Select"){
									this.setValueState(sap.ui.core.ValueState.Success);
									supplierComboFlag = true;
								}
							}
						});
						
						

						// Loading Suppliers
						var oAttributeMapData_Supplier = {};
						oAttributeMapData_Supplier.EntityName = "Supplier";
						oAttributeMapData_Supplier.Condition = {};
						oAttributeMapData_Supplier.Projection = {
							SupplierName : true,
							AddressType : true
						};
						oAttributeMapData_Supplier.schemaName = schemaPackName;
						oAttributeMapData_Supplier.cdsName    = cdsName;
						
						$.ajax({
								type       : "POST",
								url        : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
								contentType: "application/json",
								data       : JSON.stringify(oAttributeMapData_Supplier),
								dataType   : "json",
								beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
								complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
								success    : function(data) {
									supplierCombo.addItem(new sap.ui.core.ListItem({text:"Select"}));
									for (var i = 0; i < data.length; i++) {
											supplierCombo.addItem(new sap.ui.core.ListItem({
															text : data[i].SupplierName+ "__"+ data[i].AddressType
											}));
									}
									supplierCombo.setValue("");
								  },error : function(response) {
									console.log("Request Failed==>",response);
									if (response.responseText.indexOf('<html>') == -1)
										ServerResponse.setText(JSON.stringify(response.responseText));
									else
										ServerResponse.setText("Invalid Service Name");
								},
						 });

						var poNumberLabel = new sap.ui.commons.Label({
									text : "PO Number:",
									required : true
						});
						var poNumbertxt = new sap.ui.commons.TextField({
							editable : true,
							change : function() {
								poNumberFlag = false;
								var currentValue = this.getValue().trim();
								this.setValueState(sap.ui.core.ValueState.Error);
								if (currentValue == ''){
									mbox("ERROR","PO Number",ValidationMessages.ATA_0016_EMPTY);
									return false;	
								}else{
									this.setValueState(sap.ui.core.ValueState.Success);
									poNumberFlag = true;
								}
							}
						});

						var transporterNameLabel = new sap.ui.commons.Label({
							text : "Transporter Name:",
							required : true
						});
						var transporterCombo = new sap.ui.commons.DropdownBox({
							maxPopupItems : 8,
							change   : function() {
								var transporterComboFlag	= false;
								var currentValue = this.getValue();
								if (currentValue.trim()!= "Select"){
									this.setValueState(sap.ui.core.ValueState.Success);
									transporterComboFlag = true;
								}
							}
						});

						// Loading Suppliers
						var oAttributeMapData_Transporter        = {};
						oAttributeMapData_Transporter.EntityName = "Transporter";
						oAttributeMapData_Transporter.Condition  = {};
						oAttributeMapData_Transporter.Projection = {
							TransporterName : true,
							AddressType : true
						};
						oAttributeMapData_Transporter.schemaName = schemaPackName;
						oAttributeMapData_Transporter.cdsName 	 = cdsName;
						
						$.ajax({
								type       : "POST",
								url        : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
								contentType: "application/json",
								data       : JSON.stringify(oAttributeMapData_Transporter),
								dataType   : "json",
								beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
								complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
								success    : function(data) {
									transporterCombo.addItem(new sap.ui.core.ListItem({text:"Select"}));
									for (var i = 0; i < data.length; i++) {
										transporterCombo.addItem(new sap.ui.core.ListItem({
															text : data[i].TransporterName+ "__"+ data[i].AddressType
										}));
									}
									transporterCombo.setValue("");
								}
						  });

						var batchNumberLabel = new sap.ui.commons.Label({
							text : "Receiving Batch Number:",
							required : true
						});
						var batchNumbertxt = new sap.ui.commons.TextField({
							editable : true,
							change : function() {
								batchNumberflag = false;
								var currentValue = this.getValue().trim();
								this.setValueState(sap.ui.core.ValueState.Error);
								if (currentValue == ""){
									mbox("ERROR","Receiving Batch Number",ValidationMessages.ATA_0016_EMPTY);
										return false;	
								}else {
									this.setValueState(sap.ui.core.ValueState.Success);
									batchNumberflag = true;
								}
							}
						});

						var manufacturerNameLabel = new sap.ui.commons.Label({
							text : "Manufacturer Name:",
							required : true
						});
						var manufacturerCombo = new sap.ui.commons.DropdownBox({
							maxPopupItems : 8,
							change   : function() {
								var manufacturerComboFlag	= false;
								var currentValue = this.getValue();
								if (currentValue.trim()!= "Select"){
									this.setValueState(sap.ui.core.ValueState.Success);
									manufacturerComboFlag = true;
								}
							}
						});

						// Loading Suppliers
						var oAttributeMapData_Manufacturer = {};
						oAttributeMapData_Manufacturer.EntityName = "Manufacturer";
						oAttributeMapData_Manufacturer.Condition = {};
						oAttributeMapData_Manufacturer.Projection = {
							ManufacturerName : true,
							AddressType : true
						};
						oAttributeMapData_Manufacturer.schemaName = schemaPackName;
						oAttributeMapData_Manufacturer.cdsName = cdsName;
						$.ajax({
								type 		: "POST",
								url 		: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
								contentType : "application/json",
								data 		: JSON.stringify(oAttributeMapData_Manufacturer),
								dataType 	: "json",
								beforeSend  : function(data) {sap.ui.core.BusyIndicator.show(0);},
								complete 	: function(data) {sap.ui.core.BusyIndicator.hide();},
								success 	: function(data) {
									manufacturerCombo.addItem(new sap.ui.core.ListItem({text:"Select"}));
									for (var i = 0; i < data.length; i++) {
										
										manufacturerCombo.addItem(new sap.ui.core.ListItem({
												text : data[i].ManufacturerName+ "__"+ data[i].AddressType
										}));
									}
									manufacturerCombo.setValue("");
								}
						  });

						// this variable is use to create Label for Date
						recievedDateLabel = new sap.ui.commons.Label({
							text     : "Received Date:",
							labelFor : "receivedDatePicker",
							required : true
						});
						// this variable is use to select part created Date.
						recievedDatePicker = new sap.ui.commons.DatePicker({
							width : "10em",
							value : {
								path : "/dateValueReceived",
								readonly : "true",
								type : new sap.ui.model.type.Date({
									pattern : "yyyy-MM-dd"
								})
							}
						}).setTooltip("Select Recieved Date");

						recievedDatePicker.attachChange(function(oEvent){
							if(oEvent.getParameter("invalidValue")){
								oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
								mbox("ERROR",	"Received Date","Please select correct Date !");
							}else{
								oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
							}
						});
					
						var data = {
							dateValueManufactured : new Date(),
							dateValueExpiry : new Date(),
							dateValueReceived : new Date()
						};
						var oModel = new sap.ui.model.json.JSONModel();
							oModel.setData(data);
							sap.ui.getCore().setModel(oModel);
							
							
						// Manufactured date.
						manufacturedDateLabel = new sap.ui.commons.Label({
							text     : "Manufactured Date:",
							labelFor : "manufacturedDatePicker",
							required : true
						});
						var manufactDateValidation = new Date();
					        manufactDateValidation.setDate(manufactDateValidation.getDate());
					        manufacturedDatePicker = new sap.ui.commons.DatePicker({
					        	width : "10em",
					        	value : {
								path : "/dateValueManufactured",
								readonly : "true",
								type : new sap.ui.model.type.Date({
									pattern : "yyyy-MM-dd"
								},{maximum:manufactDateValidation})
							}
						}).setTooltip("Select Manufactured Date");
					        manufacturedDatePicker.attachChange(function(oEvent){
									if(oEvent.getParameter("invalidValue")){
										oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
										mbox("ERROR",	"Manufactured Date","Please select correct Date !");
									}else{
										oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
									}
								}
						);
						// Expiration date.
						
						 var expiryDateValidation = new Date();
						 	 expiryDateValidation.setDate(expiryDateValidation.getDate());
						 expiryDateLabel = new sap.ui.commons.Label({
							text : "Expiry Date:",
							labelFor : "expiryDatePicker",
							required : true
						  });
						// this variable is use to select part created Date.
						expiryDatePicker = new sap.ui.commons.DatePicker({
							width : "10em",
							value : {
							path  : "/dateValueExpiry",
							readonly : "true",
							type : new sap.ui.model.type.Date({
								pattern : "yyyy-MM-dd"
							})
							}
						}).setTooltip("Select Expiry Date");
						expiryDatePicker.attachChange(function(oEvent){
							if(oEvent.getParameter("invalidValue")){
								oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
								mbox("ERROR","Expiry Date","Please select correct Date !");
							}
							else{
								oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
							}
						});
	
					
						function updatePDFQuery(oper){
								var param = '';
								var viewData = {};
								viewData.FormName = "Material Master Storage";
								viewData.QueryName = "Material Master Storage_Query";
								viewData.Operation = oper;
								viewData.paramVar = param;
								viewData.schemaName = schemaPackName;
								viewData.cdsName = cdsName;
								var problemUrl = "/"+schemaPackName+"/xsds/shopfloor/PDFQueryUpdate.xsjs?";
								$.ajax({
										method     : 'POST',
										url        : problemUrl,
										contentType: "application/json",
										data       : JSON.stringify(viewData),
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
										complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
										async      :false,
										success    : function(response) {
											console.log("Entered into Success "+response);
										},error : function(jqXHR, textStatus,errorThrown) {
											if(jqXHR.responseText == undefined){
												oResult.setText('undefined value from server');
											}else{
												oResult.setText(jqXHR.responseText);
											}
										}
								  });
						  }
						

						var processMaterialButton = new sap.ui.commons.Button({
							text  : "Receive Material",
							press : processMaterial
						});

						var authorizeMaterialButton = new sap.ui.commons.Button({
							text : "Authorize Material",
							press : authorizeMaterial
						});
						var pdfButton = new sap.ui.commons.Button({
							text : "Save As PDF",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : function(){
								updatePDFQuery('reset');
								updatePDFQuery('update');
								var pdfData= 'Material Master Storage';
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
						});
						var ServerResponse = new sap.ui.commons.TextView({
							design : sap.ui.commons.TextViewDesign.H5
						});

						// Loading Parts
						var oAttributeMapData_part = {};
						    oAttributeMapData_part.EntityName = "Part";
						    oAttributeMapData_part.Condition = [{
							ColumnName  : "PartType",
							Value 		: "COMPONENT",
							ConType 	: "or"
						},{
							ColumnName 	: "PartType",
							Value 		: "SEMI-FINISHED",
							ConType 	: "or"
						},{
							ColumnName 	: "PartType",
							Value 		: "RAW MATERIAL",
							ConType 	: "or"
						}];

						oAttributeMapData_part.Projection = {
							PartName : true,
							PartRevision : true
						};
						oAttributeMapData_part.schemaName = schemaPackName;
						oAttributeMapData_part.cdsName = cdsName;
						
						$.ajax({
								type       : "POST",
								url        : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
								contentType: "application/json",
								data       : JSON.stringify(oAttributeMapData_part),
								dataType   : "json",
								beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
								complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
								success    : function(data) {
									partIdCombo.addItem(new sap.ui.core.ListItem({text:"Select"}));
									for (var i = 0; i < data.length; i++) {
										partIdCombo.addItem(new sap.ui.core.ListItem({
															text : data[i].PartName+ "__"+ data[i].PartRevision
										}));
									}try {
										partIdCombo.fireChange();
									}catch (e){
									}
								}
						 });

						var oAttributeMapData = {};
						oAttributeMapData.EntityName = "ReasonCodes";
						oAttributeMapData.Projection = {
							ReasonCodesName : true,
							Category        : true
						};
						oAttributeMapData.schemaName = schemaPackName;
						oAttributeMapData.cdsName = cdsName;
						$.ajax({
								type 		: "POST",
								url 		: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
								contentType : "application/json",
								data 		: JSON.stringify(oAttributeMapData),
								dataType 	: "json",
								beforeSend 	: function(data) {sap.ui.core.BusyIndicator.show(0);},
								complete 	: function(data) {sap.ui.core.BusyIndicator.hide();},
								success 	: function(data) {
										lossDefectscombo.addItem(new sap.ui.core.ListItem({text : "NA"}));
										for (var i = 0; i < data.length; i++) {
											console.log(data[i].Category);
											if (data[i].Category == "MATERIAL RECEIVING") {
												lossDefectscombo.addItem(new sap.ui.core.ListItem(
																{
																	text : data[i].ReasonCodesName
																}));
											}
										}try {
											lossDefectscombo.fireChange();
										} catch (e) {
		
										}
								}
						});

						
				        function processMaterial() {
				            var createJSONData = {};
				            var data = {};
				            ServerResponse.setText("");
				            if (verifyInputField()) {
				                if (DataCheckPoNumber()) {
				                	
				                    if (DataCheckingBatchNumber()) {
				                    	
				                        var partid = partIdCombo.getValue().split("__");
				                        data.PartNumber = partid[0];
				                        data.PartRevision = partid[1];
				                        data.UOM = uomcombo.getValue();
				                        data.ReceivedQuantity = parseFloat(receivingQtytxt.getValue());
				                        if (lossDefectscombo.getValue() != "NA") {
				                            data.LossQuantity = parseFloat(lossQtytxt.getValue());
				                            data.LossReason = lossDefectscombo.getValue();
				                            data.Comment = lossReasontxt.getValue();
				                        }
				                        data.SupplierName = supplierCombo.getValue();
				                        data.PONumber = poNumbertxt.getValue();
				                        data.TransporterName = transporterCombo.getValue();
				                        data.BatchNumber = batchNumbertxt.getValue();
				                        data.ManufacturerName = manufacturerCombo.getValue();
				                        data.QCStatus = "OPEN";
				                        data.ProcessedBy = sessionUserId;
				                        data.RecievedDate = new Date(recievedDatePicker.getValue());
				                        data.ManufacturedDate = new Date(manufacturedDatePicker.getValue());
				                        data.ExpiryDate = new Date(expiryDatePicker.getValue());
				                        data.ActualQuantity = parseFloat(actualQtytxt.getValue());
				                        createJSONData.JSONEntityData = data;
				                      
				                        createJSONData.schemaName 		= schemaPackName;
										createJSONData.cdsName 			= cdsName;
				                        
				                        $.ajax({
				                            type		: "POST",
				                            url			: "/"+schemaPackName+"/xsds/designer/MaterialMaster.xsjs",
				                            contentType	: "application/json",
				                            data		: JSON.stringify(createJSONData),
				                            dataType	: "json",
				                            beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
				                            complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
				                            success		: function(response) {
				                                console.log("Result==>", response);
				                                ServerResponse.setText(JSON.stringify(response));
				                                ClearData();
				                                loadMaterialMaster();
				                            }
				                        });
				                    } else {
				                        mbox("INFORMATION", "BatchNumber", "The BatchNumber Is All Ready_Exit");
				                    }
				                } else {
				                    mbox("INFORMATION", "PONumber", "The PO Number Is All Ready_Exit");
				                }
				            } else {
				                ServerResponse.setText("Please correct the input fields.");
				            }
				        }

				        function DataCheckPoNumber() {
				            var returnVar 	= true;
				            var partId 		= partIdCombo.getValue().split('_')[0];
				            var poNumber 	= poNumbertxt.getValue();
				            var ViewData 	= {};
				            ViewData.EntityName = "MaterialMaster";
				            ViewData.Condition = [{
				                ColumnName: "PartNumber",
				                Value: partId
				            }, {
				                ColumnName: "PONumber",
				                Value: poNumber
				            }];
				            ViewData.Projection = {
				                PONumber: true
				            };
				            ViewData.schemaName  = schemaPackName;
				            ViewData.cdsName 	 = cdsName;
							
				            $.ajax({
				                type		: "POST",
				                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
				                contentType	: "application/json",
				                data		: JSON.stringify(ViewData),
				                dataType	: "json",
				                async		: false,
				                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
				                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
				                success		: function(data) {
				                    if (data.length > 0) {
				                        var ponumber = data[0].PONumber;
				                        returnVar = false;
				                    } else {
				                        returnVar = true;
				                    }
				                },
				                error: function(response) {
				                    console.log("Request Failed==>", response);
				                    if (response.responseText.indexOf('<html>') == -1) 
				                    	ServerResponse.setText(JSON.stringify(response.responseText));
				                    else ServerResponse.setText("Invalid Service Name");
				                },
				            });
				            return returnVar;
				        }

				        function DataCheckingBatchNumber() {
				            var returnVar 	= true;
				            var partId 		= partIdCombo.getValue().split('_')[0];
				            var batchNumber = batchNumbertxt.getValue();
				            var ViewData 	= {};
				            ViewData.EntityName = "MaterialMaster";
				            ViewData.Condition = [{
				                ColumnName: "PartNumber",
				                Value: partId
				            }, {
				                ColumnName: "BatchNumber",
				                Value: batchNumber
				            }];
				            ViewData.Projection = {
				                BatchNumber: true
				            };
				            ViewData.schemaName  = schemaPackName;
				            ViewData.cdsName 	 = cdsName;
				            
				            $.ajax({
				                type		: "POST",
				                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
				                contentType	: "application/json",
				                data		: JSON.stringify(ViewData),
				                dataType	: "json",
				                async		: false,
				                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
				                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
				                success		: function(data) {
				                    if (data.length > 0) {
				                        var ponumber = data[0].PONumber;
				                        returnVar = false;
				                    } else {
				                        returnVar = true;
				                    }
				                },
				                error: function(response) {
				                    console.log("Request Failed==>", response);
				                    if (response.responseText.indexOf('<html>') == -1)
				                    	ServerResponse.setText(JSON.stringify(response.responseText));
				                    else ServerResponse.setText("Invalid Service Name");
				                },
				            });
				            return returnVar;
				        }
						
						
						function ClearData(){
								partIdCombo.setValue("");
								poNumbertxt.setValue("");  
								batchNumbertxt.setValue(""); 
								actualQtytxt.setValue("");  
								receivingQtytxt.setValue("");  
								supplierCombo.setValue("");  
								transporterCombo.setValue(""); 
								manufacturerCombo.setValue(""); 
								manufacturedDatePicker.setValue("");
								expiryDatePicker.setValue("");
								recievedDatePicker.setValue("");
								uomcombo.setValue(""); 
								lossDefectscombo.setValue("");  
								lossQtytxt.setValue("");  
								lossReasontxt.setValue("");
								lossReasontxt.setEditable(false);
						} 
						
						function RefreshData(){
								partIdCombo.setValue("");
								poNumbertxt.setValue("");  
								batchNumbertxt.setValue(""); 
								actualQtytxt.setValue("");  
								receivingQtytxt.setValue("");  
								supplierCombo.setValue("");  
								transporterCombo.setValue(""); 
								manufacturerCombo.setValue(""); 
								uomcombo.setValue(""); 
								lossDefectscombo.setValue("");  
								lossQtytxt.setValue("");  
								lossReasontxt.setValue("");  
								manufacturedDatePicker.setValue("");
								expiryDatePicker.setValue("");
								recievedDatePicker.setValue("");
								lossReasontxt.setEditable(false);
						}  
							
						var eSignResponseTV = new sap.ui.commons.TextView();
						var eSigDialog = new sap.ui.commons.Dialog();
						eSigDialog.setKeepInWindow(true);
						eSigDialog.setWidth("500px");
						eSigDialog.setHeight("200px");
						eSigDialog.addButton(buttonClose);
						var buttonClose = new sap.ui.commons.Button({
							text 	: "Close",
							style 	: sap.ui.commons.ButtonStyle.Accept,
							press 	: closeDialog
						});
						function closeDialog(oControlEvent) {
								oControlEvent.getSource().getParent().close();
						}
						eSigDialog.setDefaultButton(buttonClose);
						var eSignUserLabel = new sap.ui.commons.Label({
							text 		: "User ID :",
							labelFor 	: "eSignUserTF"
						});
						eSignUserTF = new sap.ui.commons.TextField();
						var eSignPasswordLabel = new sap.ui.commons.Label({
							text 		: "Password :",
							labelFor 	: "eSignPasswordTF"
						});
						var eSignPasswordTF = new sap.ui.commons.PasswordField({
							change : function() {
									eSignButton.focus();
							}
						});
						var eSignButton = new sap.ui.commons.Button({
							style 	: sap.ui.commons.ButtonStyle.Accept,
							text 	: "Sign In"
						});
						// creating layout for dialog box.
						var rememberCheckBox=new sap.ui.commons.CheckBox({
								checked:false,text:"Remember Me"
						});
						// creating layout for dialog box.
						var eSigDialogLayout = new sap.ui.commons.layout.MatrixLayout({
							layoutFixed 	: true,
							width 			: '470px',
							columns 		: 3,
							widths 			: [ '150px', '160px', '160px']
						});
						eSigDialog.addContent(eSigDialogLayout);
						eSigDialogLayout.removeAllRows();
						eSignUserTF.setValue("");
						eSignPasswordTF.setValue("");
						eSignResponseTV.setText("");
						eSigDialog.setModal(true);
						eSigDialog.setTitle("Electronic Signature Required");
						eSigDialogLayout.createRow(eSignUserLabel, eSignUserTF);
						eSigDialogLayout.createRow(eSignPasswordLabel,eSignPasswordTF);
						eSigDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(),eSignButton,rememberCheckBox);
						var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
						eSigDialogLayout.createRow(eSignResponseCell.addContent(eSignResponseTV));
						
						function authorizeMaterial() {
								if(!rememberCheckBox.getChecked()){
								eSignUserTF.setValue("");
								eSignPasswordTF.setValue("");
								}
								eSignResponseTV.setText("");
								eSigDialog.open();
						}
						var partMasterKey=null;
						eSignButton.attachPress(function() {
								var eSignData = {};
								var userid = eSignUserTF.getValue();
								var password = eSignPasswordTF.getValue();
								if (userid == '') {
									eSignResponseTV.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);
								}else{
										if (password == '') {
											eSignResponseTV.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
													
										} else {
											eSignData.UserId 		= userid;
											eSignData.Password	 	= password;
											eSignData.ESign 		= true;
											eSignData.schemaName 	= schemaPackName;
											eSignData.cdsName 		= cdsName;
											$.ajax({
													type 			: "POST",
													url 			: "/"+schemaPackName+"/xsds/login/loginService.xsjs",
													contentType 	: "application/json",
													data 			: JSON.stringify(eSignData),
													dataType 		: "json",
													beforeSend 		: function(data) {sap.ui.core.BusyIndicator.show(0);},
													complete	    : function(data) {sap.ui.core.BusyIndicator.hide();},
													success 		: function(response){
															console.log("Result==>",response);
															console.log("Esign Respose: ",response);
															eSignResponseTV.setText("Esign Respose: "+ response);
															if (typeof response === "undefined") {
																eSignResponseTV.setText("Soming went wrong...Check with Administrator");
																console.log("Soming went wrong...Check with Administrator");
																		
															}else{
																if (response === "loginSuccess") {
																eSignResponseTV.setText("Esign Respose1: "+ response);
																var createJSONData = {};
																var data = {};
																if (partMasterKey!=null) {
																	data.PartMasterKey 				= partMasterKey;
																	data.ESigUserId 				= userid;
																	createJSONData.schemaName 		= schemaPackName;
																	createJSONData.cdsName 			= cdsName;
																	createJSONData.JSONEntityData 	= data;
																		$.ajax({
																				type 		: "POST",
																				url 		: "/"+schemaPackName+"/xsds/shopfloor/AuthorizeReceivedMaterial.xsjs",
																				contentType : "application/json",
																				data		: JSON.stringify(createJSONData),
																				dataType	: "json",
																				beforeSend  : function(data) {sap.ui.core.BusyIndicator.show(0);},
																				complete 	: function(data) {sap.ui.core.BusyIndicator.hide();},
																				success 	: function(response) {
																					console.log("Result==>",response);
																					ServerResponse.setText(JSON.stringify(response));
																					loadMaterialMaster();
																				}
																		});
																	}else {
																		ServerResponse.setText("Please Select Approved Material Below.");
																	  }
																		eSigDialog.close();
																}else{
																	eSignResponseTV.setText("Esign Respose: "+ response);
																}
															}
														},error : function(response){
																console.log("Request Failed==>",response);
																eSignResponseTV.setText("Esign Respose: "+ response);
															},
										  });
										}

									}
							});
						authorizeMaterialButton.setEnabled(false);
						var materialUserModel = new sap.ui.model.json.JSONModel();
						materialMasterDataTable.attachRowSelect(function(event) {
									var rowIndex = event.getParameter("rowContext");
									var status = materialUserModel.getProperty("QCStatus", rowIndex);
									if (status == "APPROVED") {
										authorizeMaterialButton.setEnabled(true);
										processMaterialButton.setEnabled(false);
										partMasterKey=materialUserModel.getProperty("PartMasterKey", rowIndex);
									} else {
										authorizeMaterialButton.setEnabled(false);
									}
									
									if(status =="OPEN" || status =="AUTHORIZED" ){
										processMaterialButton.setEnabled(false);
										authorizeMaterialButton.setEnabled(false);
									}
									
						  });
							function loadMaterialMaster() {
									var viewData = {};
									viewData.TimeZone    	= [{ColumnName :"ManufacturedDate"},{ColumnName :"RecievedDate"},{ColumnName :"ExpiryDate"},{ColumnName :"SampledDate"},{ColumnName :"ReSampleDate"}];
									viewData.Zone        	= ACTIVE_CONFIGURATION_OBJ.TimeZone;
									viewData.EntityName 	= "MaterialMaster";
									viewData.Limit 			= 500;
									viewData.OrderBy 		= [ {ColumnName : "RecievedDate",Desc:true}];
									viewData.schemaName 	= schemaPackName;
									viewData.cdsName 		= cdsName;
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
											materialUserModel.setData({
														rows 			: datavalue,
														materialCols 	: materialCols
											});
											materialMasterDataTable.setModel(materialUserModel);
											materialMasterDataTable.bindAggregation("columns","/materialCols/cols",function(sId,oContext) {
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
											}
									});
							}
							
							
							
							function verifyInputField() {
									var recievedstartDate = recievedDatePicker.getValue().substring(0,10);
			                        var expiryendDate = expiryDatePicker.getValue().substring(0,10);
	                            	var manufacturedDate = manufacturedDatePicker.getValue().substring(0,10);
	                            	console.log(new Date(expiryDatePicker.getValue())+'<><><><>'+new Date());
								    var today = new Date();
								    today.setHours(0, 0, 0, 0);
								    var pickerDate = new Date(expiryDatePicker.getValue());
								    pickerDate.setHours(0, 0, 0, 0);
								    
								    if(pickerDate<today){
	    								mbox("ERROR", "Expiry Date","Please Select Valid Date!!!" );
	    								return false;
	                            	}
	                            	if(partIdCombo.getValue()=="Select"){
	                            		partIdCombo.setValueState(sap.ui.core.ValueState.Error);
	    								mbox("ERROR", "Part Name","Please Select The Part Name" );
	    								return false;
	                            	}
	                            	
	                            	if (!poNumberFlag || poNumbertxt.getValue().trim() == '') {
	                            		poNumbertxt.setValueState(sap.ui.core.ValueState.Error);
	                            		mbox("ERROR", "PO Number",ValidationMessages.ATA_0016_EMPTY);
	                            		return false;
	                            	}
	                            	
	                            	if (!poNumbertxt.getValue().match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) {
	                            		poNumbertxt.setValueState(sap.ui.core.ValueState.Error);
	                            		mbox("ERROR", "PO Number","This field should be Alpha Numeric value");
	                            		return false;
	                            	}
	                            	
	                            	if(poNumbertxt.getValue().length >= 15 ){
	                            		poNumbertxt.setValueState(sap.ui.core.ValueState.Error);
	                            		mbox("ERROR", "PO Number","PO Number must be equal or less than 15 characters");
	                            		return false;
	                            	}
	                            	if (!batchNumberflag || batchNumbertxt.getValue().trim() == '') {
										batchNumbertxt.setValueState(sap.ui.core.ValueState.Error);
										mbox("ERROR", "Receiving Batch Number",ValidationMessages.ATA_0016_EMPTY);
										return false;
	                            	}
	                            	
	                            	if (!batchNumbertxt.getValue().match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) {
	                            		batchNumbertxt.setValueState(sap.ui.core.ValueState.Error);
	                            		mbox("ERROR","Receiving Batch Number","This field should be Alpha Numeric value");
	                            		return false;
	                            	}
	                            	
	                            	if(batchNumbertxt.getValue().length >= 15 ){
	                            	
	                            		batchNumbertxt.setValueState(sap.ui.core.ValueState.Error);
	                            		mbox("ERROR", "Receiving Batch Number","Receiving Batch Number must be equal or less than 15 characters");
	                            		return false;
	                            	}
	                            	
	                            	if (actualQtytxt.getValue().trim() == '') {
	                            		actualQtytxt.setValueState(sap.ui.core.ValueState.Error);
	                            		mbox("ERROR", "Actual Quantity",ValidationMessages.ATA_0016_EMPTY);
	                            		return false;
	                            	}else if(!actualQtyFlag){
								    	mbox("ERROR","Actual Quantity",ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
	                            	}
	                            	
	                            	if (receivingQtytxt.getValue().trim() == '') {
	                            		receivingQtytxt.setValueState(sap.ui.core.ValueState.Error);
	                            		mbox("ERROR", "Receiving Quantity",ValidationMessages.ATA_0016_EMPTY);
	                            		return false;
	                            	}
	                            	else if(!receivingQtyFlag){
								   		mbox("ERROR","Receiving Quantity",ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
								   		return false;
									}
								
	                            	if (lossQtytxt.getEditable() && (!lossQtyFlag || lossQtytxt.getValue().trim() == '')) { 
										lossQtytxt.setValueState(sap.ui.core.ValueState.Error);
										mbox("ERROR", "Loss Quantity",ValidationMessages.ATA_0016_EMPTY);
										return false;
	                            	}
	                            	if (actualQtytxt.getValue().trim() == 0) {
	                            		actualQtytxt.setValueState(sap.ui.core.ValueState.Error);
	                            		mbox("ERROR", "Actual Quantity","This field should not be zero !");
	                            		return false;
	                            	}
	                            	if (receivingQtytxt.getValue().trim() == 0) {
	                            		receivingQtytxt.setValueState(sap.ui.core.ValueState.Error);
	                            		mbox("ERROR", "Receiving Quantity","This field should not be zero !");
	                            		return false;
	                            	}
							
	                            	if (parseFloat( receivingQtytxt.getValue()) > parseFloat(actualQtytxt.getValue())) {
	                            		mbox("ERROR", "Receiving Quantity","Less than or Equal to Actual Quantity !");
	                            		return false;
	                            	}
	                            		var totalloss=null;
	                            		var lossReceived= parseFloat( receivingQtytxt.getValue());
	                            		var lossQuantityValue= lossQtytxt.getValue();
	                            	if(lossQuantityValue===""){
	                            		totalloss=lossReceived;
	                            	}else{
	                            		var loss=parseFloat(lossQuantityValue);
	                            		totalloss=lossReceived+loss;
	                            	}
	                            	if (totalloss < parseFloat(actualQtytxt.getValue())) {
	                            		mbox("ERROR", "Loss Reason","Please select loss reason !");
	                            		return false;
	                            	}
	                            	
	                            	if(lossQtytxt.getValue()!=''){
	                            		if(lossReasontxt.getValue().trim() == ''){
	                            			lossReasontxt.setValueState(sap.ui.core.ValueState.Error);
		                            		mbox("ERROR", "Comments",ValidationMessages.ATA_0016_EMPTY);
		                            		return false;
	                            		}else if(lossReasontxt.getValue().length >500){
	                            			lossReasontxt.setValueState(sap.ui.core.ValueState.Error);
		                            		mbox("ERROR", "Comments","Comment must be equal or less than 500 characters");
		                            		return false;
	                            		}
	                            	}
	                            	
	                            	if(supplierCombo.getValue() =="Select"){
	                            		supplierCombo.setValueState(sap.ui.core.ValueState.Error);
	                            		mbox("ERROR", "Supplier Name","Please Select The Supplier Name!");
	                            		return false;
	                            	} 
								
	                            	if(transporterCombo.getValue() =="Select"){
	                            		transporterCombo.setValueState(sap.ui.core.ValueState.Error);
	                            		mbox("ERROR", "Transporter Name","Please Select The Transporter Name!");
	                            		return false;
	                            	}
								
	                            	if(manufacturerCombo.getValue() =="Select"){
	                            		manufacturerCombo.setValueState(sap.ui.core.ValueState.Error);
	                            		mbox("ERROR", "	Manufacturer Name","Please Select The 	Manufacturer Name!");
	                            		return false;
	                            	}
								
	                            	if(manufacturedDatePicker.getValue() == '') {
	                            		manufacturedDatePicker.setValueState(sap.ui.core.ValueState.Error);
	                            		mbox("ERROR", "Manufactured Date","Please Select Manufactured Date!");
	                            		return false;
	                            	}
	                            	if(expiryDatePicker.getValue() == '') {
	                            		expiryDatePicker.setValueState(sap.ui.core.ValueState.Error);
	                            		mbox("ERROR", "Expiry Date","Please Select Expiry Date!");
	                            		return false;
	                            	}
	                            	if(recievedDatePicker.getValue() == '') {
	                            		recievedDatePicker.setValueState(sap.ui.core.ValueState.Error);
	                            		mbox("ERROR", "Received Date","Please Select Received Date!");
	                            		return false;
	                            	}
	                            	if(expiryendDate  < recievedstartDate ){
	                            		mbox("ERROR","Received Date","Invalid Received Date");
	                            		return false;
			                    	}
			                    	if( recievedstartDate < manufacturedDate){
			                    		mbox("ERROR","Received Date","Invalid Received Date");
			                    		return false;
			                    	}
			                    //**** Received and Actual Quantity Length Validation ***//
			                    	var receivedLengthCheck=[];
			                    	receivedLengthCheck=receivingQtytxt.getValue().split(".");
								
			                    	if(receivedLengthCheck[0].length>7) {
			                    		mbox("ERROR", "Received Quantity ","Please Enter the limited length eg:1234567.123 !");
			                    		return false;
			                    	}
			                    	if(receivedLengthCheck[1]!=undefined){
			                    		if (receivedLengthCheck[1].length>3) {
			                    		mbox("ERROR", "Received Quantity ","Please Enter the limited length eg:1234567.123 !");
			                    		return false;
			                    	}}	
								
			                    	var actualdLengthCheck=[];
			                    	actualdLengthCheck=actualQtytxt.getValue().split(".");
			                    	if (actualdLengthCheck[0].length>7) {
			                    		mbox("ERROR", "Actual Quantity ",
			                    		"Please Enter the limited length eg:1234567.123 !");
			                    		return false;
			                    	}
							 if(actualdLengthCheck[1]!=undefined) {
							 if(actualdLengthCheck[1].length>3) {
									mbox("ERROR", "Actual Quantity ","Please Enter the limited length eg:1234567.123 !");
									return false;
							  }
							 }	
								//--------------------------End------------------------//
								return true;
						}

						loadMaterialMaster();

						layout.createRow(partNumberLabel, partIdCombo,poNumberLabel, poNumbertxt, batchNumberLabel,batchNumbertxt);
						layout.createRow(uomLabel, uomcombo, actualQtyLabel,actualQtytxt, receivingQtyLabel,receivingQtytxt);
						layout.createRow(lossDefectsLabel, lossDefectscombo,lossQtyLabel, lossQtytxt, lossReasonLabel,lossReasontxt);
						layout.createRow(supplierNameLabel, supplierCombo,transporterNameLabel, transporterCombo,manufacturerNameLabel, manufacturerCombo);
						layout.createRow(manufacturedDateLabel,manufacturedDatePicker, expiryDateLabel,expiryDatePicker, recievedDateLabel,recievedDatePicker);
						layout.createRow(processMaterialButton, "",authorizeMaterialButton,pdfButton);

						serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseMLC.setColSpan(7);
						serverResponseMLC.addContent(ServerResponse);
						layout.createRow(serverResponseMLC);
						var panel = new sap.ui.commons.Panel();
						panel.setTitle(new sap.ui.core.Title({
							text : "Material Master Records"
						}));
						panel.removeAllContent();
						panel.addContent(materialMasterDataTable);

						serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseDT.setColSpan(7);
						serverResponseDT.addContent(panel);
						layout.createRow(serverResponseDT);
						return layout;
					}

				});
