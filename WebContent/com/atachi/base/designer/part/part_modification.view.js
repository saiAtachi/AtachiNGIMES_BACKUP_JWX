sap.ui.jsview("com.atachi.base.designer.part.part_modification", {
	getControllerName : function() {
		return "com.atachi.base.designer.part.part_modification";
	},
	createContent : function(oController) {
				var partNameCombo 			= null;
				var partNameComboTemplate 	= null;
				var partNameComboLebel	    = null;
				var partRevisionLabel 		= null;
				var partRevisionCombo 	    = null;
				var partRevisionTemplate 	= null;
				var partDescLabel 			= null;
				var partDescTF 				= null;
				var partuomLabel   			= null;
				var partuomCombo   			= null;
				var partuomTemplate 		= null;
				
				var specificationLabel  	= null;
				var specificationCombo  	= null;
				var specificationTemplate 	= null;
				
				var bmrLabel   				= null;
				var bmrCombo  			    = null;
				var bmrTemplate 			= null;
				
				var partTypeLabel  		    = null;
				var partTypeCombo   		= null;
				var expirationDateLabel 	= null;
				var expirationDatePicker	= null;
				var createPartButton 		= null;	
				var deletePartButton 		= null;
				var productsPerComponentTF 	= null;
				var productsPerComponentLabel = null;
				
				
			
				partNameFlag     = true;
				partRevisionFlag = true;
				partUomFlag      = true;
				partDescTFFlag   = true;
				expirationDatePickerFlage = true;
				
				createPartComponents();
				setLayouts();
				
				if(objectKeyGlobal !="Part"){
						var keyArray = objectKeyGlobal.split("__");
						partNameValue=keyArray[0];
						partRevisionvalue=keyArray[1];
						partNameCombo.setValue(partNameValue);
						partRevisionCombo.setValue(partRevisionvalue);
						
						ENTITY_BASED_KEY={
							PartName:partNameValue,
							PartRevision:parseInt(partRevisionvalue)
						};
						
						try{
							partRevisionCombo.fireChange();
						}catch(exception){
							console.log("Ignore this Message="+exception.message);
						}
				  }
				
				// this function is use to create Part components 
				function createPartComponents() {
						partNameCombo = new sap.ui.commons.ComboBox({
							change : function(){
									 partNameFlag      = false;
									 var currentValue  = this.getValue();
									 this.setValueState(sap.ui.core.ValueState.Error);
									 if(currentValue=='')
								     mbox("ERROR","Part Name",ValidationMessages.ATA_0016_EMPTY);
									 else if(currentValue.length>ValidationLimits.ATA_130_PART_PART_NAME_MAX_LENGTH)
								     mbox("ERROR","Part Name",ValidationMessages.ATA_0042_PART_NAME_LENGTH_MAX_ERROR);
									 else if(currentValue.charAt("0") == " ")
									 mbox("ERROR","Part Name",ValidationMessages.ATA_0016_EMPTY);
								     else{
									     this.setValueState(sap.ui.core.ValueState.Success);
									     partNameFlag=true;
								      }
									 AttributeSetView = sap.ui.view({
										viewName : "com.atachi.base.designer.home.attribute_set_modification",
										type     : sap.ui.core.mvc.ViewType.JS
									});
									 
									AttributeSetPanel.removeAllContent();
									AttributeSetPanel.addContent(AttributeSetView);
							 }
						 });
						partNameCombo.setEditable(true);
						partNameCombo.setPlaceholder("Enter Part Name");
						partNameCombo.setTooltip("This field must be Alphabet");
						partNameComboTemplate = new sap.ui.core.ListItem({text : "{distinctParts>PartName}"});
						
						partNameComboLebel = new sap.ui.commons.Label({
							text     : "Select or Enter Part Name:",
							required : true,
							labelFor : "partNameCombo"
						});
						partRevisionLabel = new sap.ui.commons.Label({
							text     : "Part Revision:",
							required : true,
							labelFor : "partRevisionCombo"
						});
						
						partRevisionCombo = new sap.ui.commons.ComboBox({
							change : function(){
								partRevisionFlag=false;
								var currentValue=this.getValue();
								this.setValueState(sap.ui.core.ValueState.Error);
								if(currentValue=='')
							    mbox("ERROR","Part Revision",ValidationMessages.ATA_0016_EMPTY);
								else if(currentValue.length>ValidationLimits.ATA_131_PART_PART_REVISION_MAX_LENGTH)
							    mbox("ERROR","Part Revision",ValidationMessages.ATA_0043_PART_REVISION_MAX_ERROR);
								else if(!currentValue.match(ValidationRegex.ATA_202_NUMERIC))
							    mbox("ERROR","Part Revision",ValidationMessages.ATA_009_NUMERIC);
							    else{
								    this.setValueState(sap.ui.core.ValueState.Success);
								    partRevisionFlag=true;
							    }
							 }
						});
						partRevisionCombo.setEditable(true);
						partRevisionCombo.setPlaceholder("Enter Part Revision");
						partRevisionCombo.setTooltip("This field must be Numeric");
						partRevisionTemplate = new sap.ui.core.ListItem({text : "{PartValuesModel>PartRevision}"});
						partDescLabel = new sap.ui.commons.Label({
							text     : "Part Description:",
							labelFor : "partDescTF"
						});
						
						partDescTF = new sap.ui.commons.TextField({
								change : function(){
										partDescTFFlag=false;
										var currentValue=this.getValue();
										this.setValueState(sap.ui.core.ValueState.Error);
										if(currentValue.length>ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH)
									    mbox("ERROR","Part Description",ValidationMessages.ATA_0044_PART_DESC_MAX_ERROR);
										else if(currentValue.charAt("0") == " ")
										mbox("ERROR","Part Description",ValidationMessages.ATA_0016_EMPTY);
										else{
									       this.setValueState(sap.ui.core.ValueState.Success);
									       partDescTFFlag=true;
									    }
									    	   
									 }
						  });
						partDescTF.setPlaceholder("Enter Part Description");
						
						partuomLabel = new sap.ui.commons.Label({
							text      : "UOM:",
							required : true,
							labelFor : "partuomLabel"
						});
						
						partuomCombo = new sap.ui.commons.DropdownBox({
							change : function(){
									 partUomFlag=false;
									 var currentValue=this.getValue();
									 this.setValueState(sap.ui.core.ValueState.Error);
									 if(currentValue=='')
								     mbox("ERROR","Part UOM",ValidationMessages.ATA_0016_EMPTY);
									 else if(currentValue.length>ValidationLimits.ATA_130_PART_PART_NAME_MAX_LENGTH)
								     mbox("ERROR","Part UOM",ValidationMessages.ATA_0042_PART_NAME_LENGTH_MAX_ERROR);
									 else if(!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
								     mbox("ERROR","Part UOM",ValidationMessages.ATA_008_ALPHA_NUMERIC);
									 else{
								        this.setValueState(sap.ui.core.ValueState.Success);
								        partUomFlag=true;
								     }
							  }
						});
						partuomCombo.setEditable(true);
						partuomCombo.setPlaceholder("Enter Part Revision");
						partuomCombo.setTooltip("This field must be Numeric");
						partuomTemplate = new sap.ui.core.ListItem({text : "{PartValuesModel>UOMName}"});
						
						bmrLabel = new sap.ui.commons.Label({
							text     : "Bmr:",
							labelFor : "Bmr"
						});
						bmrCombo = new sap.ui.commons.DropdownBox({maxPopupItems:8});
						bmrTemplate = new sap.ui.core.ListItem({text : "{PartBmrModel>BmrName}"});
						
						
						specificationLabel = new sap.ui.commons.Label({
							text     : "Specification :",
							required : true,
							labelFor : "specificationLabel"
						});
						
						specificationCombo    = new sap.ui.commons.DropdownBox({maxPopupItems:8});
						specificationTemplate = new sap.ui.core.ListItem({text : "{PartSpecificationModel>SpecificationName}"});
						
						partTypeLabel = new sap.ui.commons.Label({
							text     : "Select Part Type:",
							required : true,
							labelFor : "partTypeCombo"
						});
						
						
						partTypeCombo = new sap.ui.commons.DropdownBox({maxPopupItems:8});
						partTypeCombo.setPlaceholder("Select PartType");
						partTypeCombo.addItem(new sap.ui.core.ListItem({text:"Select"}));
						for(var index=0;index<PART_TYPE_CONSTANT.length;index++)
					    partTypeCombo.addItem(new sap.ui.core.ListItem({text:PART_TYPE_CONSTANT[index]}));
						
					    expirationDateLabel = new sap.ui.commons.Label({
							text     : "Expiration Date:",
							labelFor : "expirationDatePicker"
						});
						expirationDatePicker = new sap.ui.commons.DatePicker({
							width   : "10em",
							value   : {
								path: "/dateValue",
								readonly:"true",
								type: new sap.ui.model.type.Date({pattern: "yyyy-MM-dd"})
						     }
						}).setTooltip("Select Expiration Date");
						expirationDatePicker.attachChange(function(oEvent){
								expirationDatePickerFlage = false;
								if(oEvent.getParameter("invalidValue")){
									oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
								}else{
									oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
									expirationDatePickerFlage = true;
								}
						});
				
						productsPerComponentLabel = new sap.ui.commons.Label({
							text     : "Product Per Component:",
							labelFor : "productsPerComponentTF"
					    });
						
						productsPerComponentTF = new sap.ui.commons.TextField({});
						
						
						var oAttributeMapData        = {};
						uomModel					 = new sap.ui.model.json.JSONModel();
						oAttributeMapData.EntityName = "UOM";
						oAttributeMapData.Projection = {
							UOMName : true,
						};
						
						oAttributeMapData.schemaName = schemaPackName;
						oAttributeMapData.cdsName    = cdsName;
						
						$.ajax({
								type       : "POST",
								url        : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
								contentType: "application/json",
								data       : JSON.stringify(oAttributeMapData),
								dataType   : "json",
								beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
								complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
								success    : function(data) {
									uomModel.setData({PartValuesModel: data});
									
									var obj={};
									obj.UOMName= "Select";
									data.splice(0, 0, obj);
									console.log("data issssss"+data.join());
									
								    sap.ui.getCore().setModel(uomModel,"PartValuesModel");
								 	 partuomCombo.bindItems("PartValuesModel>/PartValuesModel",partuomTemplate);
								},error : function(response) {
									console.log("Request Failed==>",response);
									if (response.responseText.indexOf('<html>') == -1)
										ServerResponse.setText(JSON.stringify(response.responseText));
									else
										ServerResponse.setText("Invalid Service Name");
								},
						 });
						
						var oAttributeMapData        = {};
						SpecificationModel           = new sap.ui.model.json.JSONModel();
						oAttributeMapData.EntityName = "Specification";
						oAttributeMapData.Projection = {
							SpecificationName : true,
						};
						oAttributeMapData.schemaName = schemaPackName;
						oAttributeMapData.cdsName    = cdsName;
						
						$.ajax({
								type       : "POST",
								url        : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
								contentType: "application/json",
								data       : JSON.stringify(oAttributeMapData),
								dataType   : "json",
								beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
								complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
								success    : function(data) {
									SpecificationModel.setData({PartValuesModel: data});
									
									var obj={};
									obj.SpecificationName= "Select";
									data.splice(0, 0, obj);
									console.log("data issssss"+data.join());
								 	sap.ui.getCore().setModel(SpecificationModel,"PartSpecificationModel");
								 	specificationCombo.bindItems("PartSpecificationModel>/PartValuesModel",specificationTemplate);
								}
						 });
				
						createPartButton = new sap.ui.commons.Button({
							text  : "Add / Modify Part",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : createPart
						});
				
						deletePartButton = new sap.ui.commons.Button({
							text  : "Remove Part",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : deletePart
						});
				
						var obmrMapData        = {};
						BmrModel               = new sap.ui.model.json.JSONModel();
						obmrMapData.EntityName = "Bmr";
						obmrMapData.Projection = {
								BmrName : true,
						};
						obmrMapData.schemaName = schemaPackName;
						obmrMapData.cdsName    = cdsName;

						$.ajax({
								type       : "POST",
								url        : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
								contentType: "application/json",
								data       : JSON.stringify(obmrMapData),
								dataType   : "json",
								beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
								complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
								success    : function(data) {
										BmrModel.setData({BmrValuesModel: data});
									 	sap.ui.getCore().setModel(BmrModel,"PartBmrModel");
									 	   
									 	var obj={};
										obj.BmrName= "Select";
										data.splice(0, 0, obj);
										console.log("data issssss"+data.join());
									 	  
									 	bmrCombo.bindItems("PartBmrModel>/BmrValuesModel",bmrTemplate);
									 	bmrCombo.addItem(new sap.ui.core.ListItem({text:"NA"}));
									 	bmrCombo.setValue("NA");
								}
						  });
						
						partTypeCombo.attachChange(function() {
							var type = partTypeCombo.getValue();
							if(type !="COMPONENT" ){
								specificationCombo.setEnabled(true);
								if(type =="PRODUCT")
								bmrCombo.setEnabled(true);
								else
								bmrCombo.setEnabled(false);
							 }else{
								   specificationCombo.setEnabled(false);
								    bmrCombo.setEnabled(false);
									bmrCombo.setValue("NA");
									specificationCombo.setValue("");
							 }
						 });
							
						partNameCombo.attachChange(function(){
							Refresh();
						});
						
						
						function Refresh(){
							partDescTF.setValue(""); 
							partTypeCombo.setValue(""); 
							partuomCombo.setValue("");  
							specificationCombo.setValue(""); 
							bmrCombo.setValue("");  
							productsPerComponentTF.setValue(""); 
							expirationDatePicker.setValue(""); 
						}
						
						
						partRevisionCombo.attachChange(function() {
								selectedPartName     = partNameCombo.getValue();
								selectedPartRevision = partRevisionCombo.getValue();
								if(selectedPartRevision.match(ValidationRegex.ATA_202_NUMERIC) && selectedPartRevision != "" ){
									
								console.log("Data--",selectedPartName,selectedPartRevision);
								partRevisionModel     = new sap.ui.model.json.JSONModel();
								var oAttributeMapData = {};
								oAttributeMapData.EntityName = "Part";
								oAttributeMapData.Condition  =  [{
									ColumnName : "PartName",
									Value      : selectedPartName
									},{
										ColumnName : "PartRevision",
										Value      : selectedPartRevision
								  }];
								oAttributeMapData.schemaName = schemaPackName;
								oAttributeMapData.cdsName    = cdsName;                            
								                            
						        $.ajax({
										type       : "POST",
										url        : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
										contentType: "application/json",
										data       : JSON.stringify(oAttributeMapData),
										dataType   : "json",
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
										complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
										success    : function(data) {
											if (data.length > 0) {
											
												partRevisionModel.setData({
													PartRevisionValues : data[0]
												});
												
												console.log('partRevisionModel-'+ partRevisionModel.getJSON());
												sap.ui.getCore().setModel(partRevisionModel,"PartRevisionModel");
												partDescTF.bindValue("PartRevisionModel>/PartRevisionValues/PartDescription");
												partuomCombo.bindValue("PartRevisionModel>/PartRevisionValues/UOM");
												if(data[0]!=undefined && data[0].SpecificationName!=undefined)
												specificationCombo.bindValue("PartRevisionModel>/PartRevisionValues/SpecificationName/SpecificationName");
												bmrCombo.bindValue("PartRevisionModel>/PartRevisionValues/BmrName");
												expirationDatePicker.bindValue("PartRevisionModel>/PartRevisionValues/ExpirationDate");
									        	partTypeCombo.bindValue("PartRevisionModel>/PartRevisionValues/PartType");
									        	productsPerComponentTF.bindValue("PartRevisionModel>/PartRevisionValues/ProductsPerCompenent");
									        	
									        	try{
									        		partTypeCombo.fireChange();
									        	}catch(exception)
									        	{
									        	}
											} 
										},error : function(response) {
											console.log("Request Failed==>",response);
											if (response.responseText.indexOf('<html>') == -1){
											}else
												ServerResponse.setText("Invalid Service Name");
										},
								   });
							   }
					    });
				
						ServerResponse = new sap.ui.commons.TextView({
						    design : sap.ui.commons.TextViewDesign.H5
						});
				}
				
				function verifyInputField(){
						var specificationFlag = true;
						var currentdate       = new Date();
						var monthNames        = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
						                         "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
						                        ];
						var month        = monthNames[currentdate.getMonth()];
						var day          = currentdate.getDate();
						var year         = currentdate.getFullYear();
						var date         = month+' '+day+', '+year;
						var selecteddate = expirationDatePicker.getValue();
						var currentDate  = new Date(date); 
					    var newdate      = new Date(selecteddate);
						console.log("currentdate1-",date);
						console.log("selecteddate-",selecteddate);
						if(!partNameFlag || partNameCombo.getValue()==''){
						     partNameCombo.setValueState(sap.ui.core.ValueState.Error);
							 mbox("ERROR","Part Name",ValidationMessages.ATA_0016_EMPTY);
							 return false;
						}else if(!partRevisionFlag || partRevisionCombo.getValue()==''){
							 partRevisionCombo.setValueState(sap.ui.core.ValueState.Error);
							 mbox("ERROR","Part Revision",ValidationMessages.ATA_0016_EMPTY);
							 return false;
						}else if(partTypeCombo.getValue()=="Select"){
							 mbox("ERROR","Part Type","Please Select The Part Type");
							 return false;
						}
					   if(partuomCombo.getValue()=="Select"){
							 mbox("ERROR","UOM","Please Select The UOM");
							 return false;
						}else if(!partUomFlag || partuomCombo.getValue()==''){
							 partuomCombo.setValueState(sap.ui.core.ValueState.Error);
							 mbox("ERROR","UOM",ValidationMessages.ATA_0016_EMPTY);
							 return false;
						}else if(!partDescTFFlag){
							partDescTF.setValueState(sap.ui.core.ValueState.Error);
							return false;
						}else if(newdate < currentDate || newdate == currentDate){
							 mbox("ERROR","ExpiryDate","Invalid Expiry Date");
							 return false;
						}
					
						if(!expirationDatePickerFlage){
							expirationDatePicker.setValueState(sap.ui.core.ValueState.Error);
						    mbox("ERROR","Date","Select Valid Date");
						    return false;
						}if( partTypeCombo.getValue()==="PRODUCT"||partTypeCombo.getValue()=="SEMI-FINISHED" || partTypeCombo.getValue()=="RAW MATERIAL"){
							if(partTypeCombo.getValue()==="PRODUCT"){
								if(bmrCombo.getValue()=='NA'||bmrCombo.getValue()=="Select"&& bmrCombo.getEnabled()){
									   mbox("ERROR","Bmr","Please select valid Bmr name !");
									   return false;	
								 }else{
									   bmrCombo.setValueState(sap.ui.core.ValueState.Success);
								 }
							 }
						     if(!specificationFlag||specificationCombo.getValue()=='' || specificationCombo.getValue()=="Select" ){
							   mbox("ERROR","Specification","Please select valid specification name !");
							   return false;
						     }else{
						    	specificationCombo.setValueState(sap.ui.core.ValueState.Success);
						     }
						}
						return true;
				}
				
				
				// this function is use to create part
				
				function createPart() {
						var createJSONData = {};
						var data           = {};
						var partName       = partNameCombo.getValue().trim();
						var partRevision   = parseInt(partRevisionCombo.getValue());
						objectKeyGlobal=partName+"__"+partRevision;
						if (verifyInputField()){
							
							data.PartName        = partName;
							data.PartRevision    = partRevision;
							data.PartDescription = partDescTF.getValue();
							data.UOM             = partuomCombo.getValue();
							data.PartType        = partTypeCombo.getValue();
							if(partTypeCombo.getValue() !="COMPONENT"){
								var oJSONEntityData = {SubEntity:"Specification", Key:{SpecificationName:specificationCombo.getValue()}};
								data.SpecificationName= oJSONEntityData;
								if(partTypeCombo.getValue()=="PRODUCT")
									data.BmrName = bmrCombo.getValue();
								else
									data.BmrName = "NA";
							}
							data.ProductsPerCompenent     = parseInt(productsPerComponentTF.getValue());
							data.ExpirationDate           = expirationDatePicker.getValue();
							createJSONData.EntityName     = "Part";
							createJSONData.SessionUser    = sessionUserId;
							createJSONData.JSONEntityData = data;
							createJSONData.KeyData = {
								PartName      : partName,
								PartRevision  : partRevision
							};
							ENTITY_BASED_KEY = createJSONData.KeyData;
							
							createJSONData.schemaName = schemaPackName;
							createJSONData.cdsName    = cdsName;
							
							$.ajax({
									type       : "POST",
									url        : "/"+schemaPackName+"/xsds/designer/AddOrUpdateWithJSONElemntsService.xsjs",
									contentType: "application/json",
									data       : JSON.stringify(createJSONData),
									dataType   : "json",
									beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
									complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
									success    : function(response) {
										console.log("Result==>",response);
										ServerResponse.setText(response);
										refreshPart();
									},error : function(response) {
										console.log("Request Failed==>",response);
										if (response.responseText.indexOf('<html>') == -1)
											ServerResponse.setText(JSON.stringify(response.responseText));
										else
											ServerResponse.setText("Invalid Service Name");
									},
							   });
						}else{
							ServerResponse.setText("Please correct the input fields.");
					  }
				 }
				
					
				function deletePart() {
						var deleteJSONData = {};
						var partName       = partNameCombo.getValue();
						objectKeyGlobal    = partName;
						var partRevision   = partRevisionCombo.getValue();
						if (partRevision !='' && partRevision.charAt("0") != " "){
							deleteJSONData.EntityName  = "Part";
							deleteJSONData.SessionUser = sessionUserId;
							deleteJSONData.KeyData = {
									PartName :     partName,
									PartRevision : partRevision
								};
							deleteJSONData.schemaName = schemaPackName;
							deleteJSONData.cdsName    = cdsName;
							
							 $.ajax({
									type       : "POST",
									url        : "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
									contentType: "application/json",
									data       : JSON.stringify(deleteJSONData),
									dataType   : "json",
									beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
									complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
									success    : function(response) {
										console.log("Result==>", response);
										ServerResponse.setText(JSON.stringify(response));
										partDescTF.setValue("");
										expirationDatePicker.setValue("");
										refreshPart();
									},error : function(response) {
										console.log("Request Failed==>",response);
										if (response.responseText.indexOf('<html>') == -1)
											ServerResponse.setText(JSON.stringify(response.responseText));
										else
											ServerResponse.setText("Invalid Service Name");
									},
						      });
						 }else{
							ServerResponse.setText("Please correct the input fields.");
						}
			    }
				
			  function refreshPart(){
						var viewData = {};
						viewData.EntityName = "Part";
						viewData.Projection = {
								PartName     : true,
								PartRevision : true
						};
						viewData.OrderBy = [ {
							ColumnName : "PartName",
							Desc:false
						}];
						
						viewData.schemaName = schemaPackName;
						viewData.cdsName    = cdsName;
						
						$.ajax({
								type       : "POST",
								url        : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
								contentType: "application/json",
								data       : JSON.stringify(viewData),
								dataType   : "json",
								beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
								complete   : function(data) {sap.ui.core.BusyIndicator.hide();},
								success    : function(data) {
									var partModel    = new sap.ui.model.json.JSONModel();  
									var modifiedPart = getEntityKey(data);
									partModel.setData({partRows : modifiedPart});
									sap.ui.getCore().setModel(partModel,"partModel");
								},error : function(response) {
									console.log("Request Failed==>",response);
									if (response.responseText.indexOf('<html>') == -1)
										ServerResponse.setText(JSON.stringify(response.responseText));
									else
										ServerResponse.setText("Invalid Service Name");
								},
						 });
				  }
				
				function getEntityKey(data) {
						var resultArray=[];
						for (var index = 0; index < data.length; index++) {
							var result = "";
							for ( var key in data[index]) {
								if(result === "")
									result = result + data[index][key];
								else
									result = result +"__"+data[index][key];
							}
							resultArray[index]={PartId:result};
					    }
						return resultArray;
				 }
				
				function setLayouts() {
					
					partModificationLayout = new sap.ui.commons.layout.MatrixLayout({
						layoutFixed : true,
						width 		: '680px',
						columns 	: 5,
						widths 		: [ '160px', '160px', '150px', '150px', '50px' ]
					});
					partModificationLayout.createRow(partNameComboLebel, partNameCombo);
					partModificationLayout.createRow(partRevisionLabel, partRevisionCombo);
					partModificationLayout.createRow(partDescLabel, partDescTF);
					partModificationLayout.createRow(partTypeLabel, partTypeCombo);
					partModificationLayout.createRow(partuomLabel, partuomCombo);
					partModificationLayout.createRow(specificationLabel, specificationCombo);
					partModificationLayout.createRow(bmrLabel, bmrCombo);
					partModificationLayout.createRow(productsPerComponentLabel, productsPerComponentTF);
					partModificationLayout.createRow(expirationDateLabel,expirationDatePicker);
					partModificationLayout.createRow(createPartButton,deletePartButton);
			
					serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
					serverResponseMLC.setColSpan(4);
					serverResponseMLC.addContent(ServerResponse);
					partModificationLayout.createRow(serverResponseMLC);
						
				}
					return partModificationLayout;
		   }
    });
