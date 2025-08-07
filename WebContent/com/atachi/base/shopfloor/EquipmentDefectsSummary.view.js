ValidationRegex = {
		ATA_201_ALPHA_NUMERIC:/^[0-9: ]*$/i,//a-z
		ATA_202_NUMERIC:/^[0-9 ]*$/,
		ATA_203_ALPHABETS:/^[a-z ]*$/i,
		ATA_204_EMAIL:/^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i,
		ATA_205_FLOAT: /(\d{1,2}\.(?=\d{1,2}))/,
		ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION : /^(?=.*[A-Z0-9])[\w.,?!"'\/$ ]+$/i,
		//ATA_207_PLUS_SYMBOL_WITH_NUMBER : /^\+?([0-9]{2})\)?[-. ]?([0-9]{6})[-. ]?([0-9]{6})$/,
		ATA_207_PLUS_SYMBOL_WITH_NUMBER : /^\+?[0-9 ]*$/,	 
};




sap.ui
		.jsview(
				"com.atachi.base.shopfloor.EquipmentDefectsSummary",
				{
					getControllerName : function() {
						return "com.atachi.base.shopfloor.EquipmentDefectsSummary";
					},

					createContent : function(oController) {
						/*var pdsArrayObject = [];
						var printTempData = null;
						var printAllObjectData = null;*/
						var ftime=null;
						var ttime=null;
						var FromTimeTF=null;
						var ToTimeTF=null;
						var fromtimeflag=true;
						var totimeflag=true;
						layout = new sap.ui.commons.layout.MatrixLayout({
							layoutFixed : true,
							width : '1070px',

							widths : [ '120px', '160px', '160px', '180px',
									'120px', '180px', '120px' ]
						});
						
						var data = {
								dataValue1 :''//,dataValue :''

							};
						var data1 = {
							dataValue :''

							};
						
						
						var startDateRtn = '';
						var endDateRtn = '';
						
						
						
						var oModel = new sap.ui.model.json.JSONModel();
						oModel.setData(data);
						sap.ui.getCore().setModel(oModel);
						
						var oModel = new sap.ui.model.json.JSONModel();
						oModel.setData(data1);
						sap.ui.getCore().setModel(oModel);
						
						
						var startDateLabel = new sap.ui.commons.Label({
							text : "From Date:",
							labelFor : "startDateDropBox"
						});
						// this variable is use to create reasonCodes select
						// dropdownbox.
						var startDateDropBox = new sap.ui.commons.DatePicker(
								
								
								{
							width: "10em",
							value: {
								path: "/dataValue1",
								readonly:"true",
								type: new sap.ui.model.type.Date({pattern: "yyyy-MM-dd",strictParsing: true})
						}
						}).setTooltip("Select Date");
						
						//startDateDropBox.setValue('');
						
						
						
						var toDateLabel = new sap.ui.commons.Label({
							text : "To Date:",
							labelFor : "toDateDropBox"
						});
						// this variable is use to create reasonCodes select
						// dropdownbox.
						var toDateDropBox = new sap.ui.commons.DatePicker(
						
								{
							width: "10em",
							value: {
								path: "/dataValue",
								readonly:"true",
								/*//type: new sap.ui.model.type.Date({pattern: "yy-MM-dd"})
								//type: new sap.ui.model.type.Date({pattern: "MMM dd, yyyy",strictParsing: true})
								*/
								type: new sap.ui.model.type.Date({pattern: "yyyy-MM-dd",strictParsing: true})
							
							
							}
						}).setTooltip("Select Date");
						//toDateDropBox.setValue('');
						
						var EquipmentLabel = new sap.ui.commons.Label({
							text : "Select Equipment:",
							//required : true,
							labelFor : "EquipmentCombo"
						});
						var EquipmentCombo = new sap.ui.commons.DropdownBox();
						EquipmentCombo.setEditable(true);
						EquipmentCombo.setTooltip("Select Equipment");
						
						var FromTimeLabel = new sap.ui.commons.Label({
							text : "From Time:",
							//required : true,
							labelFor : "FromTimeTF"
						});
						 FromTimeTF = new sap.ui.commons.TextField({
							tooltip : 'Enter From Time',
							width : '10em',
							change:function(){
								
								if(validateFromTimeRegExp()){
									validateFromTime();
								}
								
								
								
							
							}
						
						});
						
						var ToTimeLabel = new sap.ui.commons.Label({
							text : "To Time:",
							//required : true,
							labelFor : "ToTimeTF"
						});
						 ToTimeTF = new sap.ui.commons.TextField({
							tooltip : 'Enter To Time',
							width : '10em',
							change:function(){

								if(validateToTimeRegExp()){
									validateToTime();
								}
							
							}
						
						});
						
						
						
						
						
					
						var getReportbetweenButton = new sap.ui.commons.Button({
							text : "Get Report",
							//style : sap.ui.commons.ButtonStyle.Accept,
							press : function(evt){
							
							
								var fromtime=FromTimeTF.getValue();
							 ftime=startDateDropBox.getValue()+"T"+fromtime+":00.491Z";
							
								var totime=ToTimeTF.getValue();
							 ttime=toDateDropBox.getValue()+"T"+totime+":00.491Z";
								
								
								console.log("ftime issssssss ftimeeeeeeeeeeeee"+ftime);
								console.log("ttime issssssssss ttimeeeeeeeeeeee"+ttime);
								
								if(validateFromTimeRegExp()){
									if(validateFromTime()){
										if(validateToTimeRegExp()){
										if(validateToTime()){
											getReportBetDates();
										}
										}
										}
									}
								
								
								
								
								
										
								
							}
								
							
						});
						
						loadequipments();
						
						
						
						 var equipmentsDefectsSummaryTable = new sap.ui.table.DataTable({
								title : "EQUIPMENT DEFECTS LOG HISTORY",
								visibleRowCount : 7,
								selectionMode : sap.ui.table.SelectionMode.Single,
								editable : false
							});
						 
						
						
						var equipmentDefectsCols = {
							"cols" : [
									{
										"ColumnName" : "LogId",
										"BindingAttribute" : "LogID",
											"width" : "150px"
									},
									{
										"ColumnName" : "EquipmentName",
										"BindingAttribute" : "EquipmentName",
										"width" : "150px"
									},
									{
										"ColumnName" : "ReasonCodeName",
										"BindingAttribute" : "ReasonCodeName",
										"width" : "150px"
									},

									{
										"ColumnName" : "ReasonCodeDesc",
										"BindingAttribute" : "ReasonCodeDesc",
										"width" : "150px"
									},
									
									{
										"ColumnName" : "ClosedUserID",
										"BindingAttribute" : "ClosedUserID",
										"width" : "150px"
									},
									{
										"ColumnName" : "OpenTime",
										"BindingAttribute" : "OpenTime",
										"width" : "150px"
									},
									{
										"ColumnName" : "CloseTime",
										"BindingAttribute" : "CloseTime",
										"width" : "150px"
									},
									
									{
										"ColumnName" : "ClosedTime",
										"BindingAttribute" : "ClosedTime",
										"width" : "150px"
									},

									
									{
										"ColumnName" : "Status",
										"BindingAttribute" : "Status",
										"width" : "150px"
									},
									
									{
										"ColumnName" : "Comments",
										"BindingAttribute" : "Comments",
										"width" : "150px"
									}
							]
						};
						
						
						var equipmentDefectsModel = new sap.ui.model.json.JSONModel();
						equipmentDefectsModel.setData("");
					
				        function getReportBetDates(){
				        	
				        	
				        	equipmentsDefectsSummaryTable.unbindAggregation();
				        	equipmentsDefectsSummaryTable.clearSelection();
							var defectsData = {};
							defectsData.EntityName = "EquipmentDefects";	
							defectsData.fromtime = ftime;
							defectsData.totime = ttime;
							defectsData.equipment=EquipmentCombo.getValue();
			
							defectsData.Projection = {
									LogID :true,
									EquipmentName : true,
									ReasonCodeName : true,
									ReasonCodeDesc : true,
									//ApplicationUserID:true,
									ClosedUserID:true,
									OpenTime:true,
									CloseTime:true,
									ClosedTime:true,
									Status:true,
									Comments:true,
							
							};
							defectsData.schemaName = schemaPackName;
							defectsData.cdsName = cdsName;
							$.ajax({
										type : "POST",
										url : "/"+schemaPackName+"/xsds/shopfloor/GetReportBetweenDates.xsjs",
										contentType : "application/json",
										data : JSON.stringify(defectsData),
										dataType : "json",
										async:false,
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(Data) {
											wipPrint = Data;
											equipmentDefectsModel.setData({
												rows : Data,
												equipmentDefectsCols : equipmentDefectsCols
											
											});
											console.log('Checking data ',Data);
											equipmentsDefectsSummaryTable.setModel(equipmentDefectsModel);
											equipmentsDefectsSummaryTable.bindAggregation(
															"columns",
															"/equipmentDefectsCols/cols",
															function(sId,
																	oContext) {
																var textTV = new sap.ui.commons.TextView();
																var bindString = oContext
																		.getProperty("BindingAttribute");
																var bindwidth = oContext.getProperty("width");
																return new sap.ui.table.Column(
																		sId,
																		{
																			label : "{ColumnName}",
																			template : textTV
																					.bindText(bindString),
																			width : bindwidth,
																			sortProperty : bindString,
																			filterProperty : bindString
																		});
															});
											equipmentsDefectsSummaryTable.bindRows("/rows");

										}
									});
					

					
				        	
				        	
				        }
				        function loadequipments(){
							
		                	//alert();
									var equipmentget = {};
									equipmentget.EntityName = "Equipment";
									
									equipmentget.Projection = {
											EquipmentName : true
									};
									equipmentget.schemaName = schemaPackName;
									equipmentget.cdsName = cdsName;
									$.ajax({
												type : "POST",
												url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
												contentType : "application/json",
												data : JSON
														.stringify(equipmentget),
												dataType : "json",
												beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
		                                      console.log("equipment data length..."+data.length);
													if(data != null){
		                                    	  for (var i = 0; i < data.length; i++) {
														
		                                    		  EquipmentCombo.addItem(new sap.ui.core.ListItem({text : data[i].EquipmentName}));
															                             }
			                                                                     } 
		                                             }
												});
												}
				    	
				        
				        
				        function validateFromTimeRegExp(){
							
							if(!fromtimeflag ||!FromTimeTF.getValue().match(ValidationRegex.ATA_201_ALPHA_NUMERIC)){
				        		//console.log("first ifffffff");
								FromTimeTF
								.setValueState(sap.ui.core.ValueState.Error);
				        		mbox("ERROR", "FromTime ",
								"FromTime can not be Alphabets");
				        		return false;
				        		
				        	}else{
				        		FromTimeTF
								.setValueState(sap.ui.core.ValueState.Success);
				        		return true;
				        	}
			
							}
				        
				        
				        
				        function validateToTimeRegExp(){
				        	if(!totimeflag ||!ToTimeTF.getValue().match(ValidationRegex.ATA_201_ALPHA_NUMERIC)){
				    		//console.log("first ifffffff");
				        ToTimeTF
							.setValueState(sap.ui.core.ValueState.Error);
				    		mbox("ERROR", "ToTime ",
							"ToTime can not be Alphabets");
				    		return false;
				    		
				    	}else{
				    		ToTimeTF
							.setValueState(sap.ui.core.ValueState.Success);
				    		return true;
				    	}
				        }
							
				        
				  
							function validateFromTime(){
								var frmtime=FromTimeTF.getValue();
								console.log("frmtime isssssss"+frmtime);
								console.log("substring hours issssssssss"+frmtime.substr(0,2));
								var fromhours=parseInt(frmtime.substr(0,2));
								console.log("substring minutes issssssssss"+frmtime.substr(3,5));
								var fromminutes=parseInt(frmtime.substr(3,5));
								
								
								if((fromhours>=0 && fromhours<=23) && (fromminutes>=0 && fromminutes<=59)){
									console.log("in first ifffff");
								
										console.log("in second ifffff");
										//console.log(fromminutes);
										//console.log("trueeee");
										FromTimeTF.setValueState(sap.ui.core.ValueState.Success);
									return true;
								
								}else{
									FromTimeTF
									.setValueState(sap.ui.core.ValueState.Error);
					        		mbox("ERROR", "FromTime ",
									"Please Enter Valid Hours And Minutes");
					        		return false;
								}
							}
						
							
							function validateToTime(){
								var totime=ToTimeTF.getValue();
								console.log("frmtime isssssss"+totime);
								console.log("substring hours issssssssss"+totime.substr(0,2));
								var tohours=parseInt(totime.substr(0,2));
								console.log("substring minutes issssssssss"+totime.substr(3,5));
								var tominutes=parseInt(totime.substr(3,5));
								
								
								if((tohours>=0 && tohours<=23) && (tominutes>=0 && tominutes<=59)){
									console.log("in first ifffff");
								
										console.log("in second ifffff");
										//console.log(fromminutes);
										//console.log("trueeee");
										ToTimeTF.setValueState(sap.ui.core.ValueState.Success);
									return true;
								
								}else{
									ToTimeTF
									.setValueState(sap.ui.core.ValueState.Error);
					        		mbox("ERROR", "ToTime ",
									"Please Enter Valid Hours And Minutes");
					        		return false;
								}
							}
							
							
							
							
							
						//layout.createRow(equipmentsDefectsSummaryTable);
						var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseMLC.setColSpan(11);
						layout.createRow(EquipmentLabel,EquipmentCombo);
						layout.createRow(startDateLabel,startDateDropBox,toDateLabel,toDateDropBox);
						layout.createRow(FromTimeLabel,FromTimeTF,ToTimeLabel,ToTimeTF);
						layout.createRow(getReportbetweenButton);
						
						serverResponseMLC.addContent(equipmentsDefectsSummaryTable);

						layout.createRow(serverResponseMLC);

					
						return layout;
					}
				});