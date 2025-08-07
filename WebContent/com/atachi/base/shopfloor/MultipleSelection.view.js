sap.ui.jsview("com.atachi.base.shopfloor.MultipleSelection", {
	getControllerName : function() 
	{
		return "com.atachi.base.shopfloor.MultipleSelection";
	},
	createContent : function(oController) 
	{
		
		console.log('Screen: MultipleSelection');
		var serverResponse = new sap.ui.commons.TextView({
			
			design : sap.ui.commons.TextViewDesign.H5
		});
		
		serverResponse.setText("Please Configure Buttons from Configuration Operation.");
		
		// Kishore Changes Start
		var count=0;
		var reasonCDGrparr=null;
		var Equipment = "";
		var Reason    = "";
		
		//Tables, Layout, Panels and Cells  Start
		var equipmentDefectsTable = new sap.ui.table.DataTable(
		{   
			width : '1050px',
			visibleRowCount : 10,
			selectionMode : sap.ui.table.SelectionMode.Single
			//selectionMode : sap.ui.table.SelectionMode.Multi
		});
		var equipmentDefectsModel = new sap.ui.model.json.JSONModel();
		var equipmentDefectsCols ={"colls" : [ 
			{
				"ColumnName" : "Equipment Name",
				"BindingAttribute" : "EquipmentName"
			}, {
				"ColumnName" : "ReasonCode Name",
				"BindingAttribute" : "ReasonCodeName"
			}, {
				"ColumnName" : "ReasonCode Count",
				"BindingAttribute" : "RCCNT"
			}, {
				"ColumnName" : "Employee Name",
				"BindingAttribute" : "ApplicationUserID"
			}
			]
		};
		
		var equipmentLayout = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '1050px',
			columns : 8,
			widths : [ '180px', '180px', '180px', '180px','180px', '100px','100px','100px']
		});
		
		var equipmentPanel = new sap.ui.commons.Panel({
			width: "1050px"
		});
								
		
		
		var equipmentCell = new sap.ui.commons.layout.MatrixLayoutCell();
		equipmentCell.setColSpan(10);
		equipmentCell.addContent(equipmentPanel);
		
		
		
		var reasonCodeLayout = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '1050px',
			columns : 8,
			widths : [ '180px', '180px', '180px', '180px','180px', '100px','100px','100px']
		});
		
		var reasonCodePanel = new sap.ui.commons.Panel({
			width: "1050px"
		});
		
		
		
		var equipmentDefectsLayout = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '1050px',
			columns : 8,
			widths : [ '180px', '160px', '120px', '130px','120px', '120px','80px','100px']
		});
		
		var equipmentDefectsPanel = new sap.ui.commons.Panel({
			width: "1050px"
		});
		
		
		
		//Layout, Panels and Cells  end
		//Buttons or vars start 
		
		var selectedEquipment=null;
		var selectedReasonCode=null;
		var equipmentButton= null;
		equipmentButton = [];
		//selectedEquipment =[];
		var reasonCodeButton= null;
		reasonCodeButton=[];
		
		var saveButton = new sap.ui.commons.Button({
			text : "Save",
			style : sap.ui.commons.ButtonStyle.Accept,
			press : function(){
				
//				var selectedEquipment=null;
//				var selectedReasonCode=null;
			//if(oButton1.getText() == 'MultipleDefects/SingleMould')	{
			if(oButton2.getStyle() == "Accept")	{
				
				for(i=0;i<reasonCodeButton.length;i++){
					var style = reasonCodeButton[i].getEnabled()
				if(style)	
				 {	
					var selectedReasonCode = reasonCodeButton[i].getText()
					
					selectedReasonCode  = selectedReasonCode.split('(')
					
					selectedReasonCode  = selectedReasonCode[0]
					
					Reason = selectedReasonCode
					
					
					
				    break;
					
				 }	
				}
				
				
				var Equipresult=[];
				for(i=0;i<equipmentButton.length;i++){
					var style 	= equipmentButton[i].getStyle()
					
				if(style == "Reject")	
				 {	
					var selectedEquipment = equipmentButton[i].getText()
					
					var Equipmentdesc = equipmentdesc(selectedEquipment)
					insertEquipmentReasonCode(selectedEquipment,selectedReasonCode,Equipmentdesc);
					console.log('selected Multiple EquipmentCode --', selectedEquipment);
					console.log('selected single ReasonCode --', selectedReasonCode);
					//Equipment = selectedEquipment
					Equipresult.push(selectedEquipment);
				 }	
				}
				for(var i=0;i<Equipresult.length;i++){
					if(Equipment==""){
						Equipment=Equipment+Equipresult[i];
					}else{
						Equipment=Equipment+','+Equipresult[i];
					}
				}
				//alert("Reason",Reason);
				sendmail(Equipment,Reason)
			}
			else if(oButton1.getStyle() == "Accept"){
				
				for(i=0;i<equipmentButton.length;i++){
					var style = equipmentButton[i].getEnabled()
				if(style)	
				 {	
					var selectedEquipment = equipmentButton[i].getText()
					Equipment = selectedEquipment;
					Equipment = Equipment;
				    break;
					
					console.log('selected Multiple EquipmentCode --', selectedEquipment);
					console.log('selected single ReasonCode --', selectedReasonCode);
				 }	
				}
			var result=[];
			//var code="";
				for(i=0;i<reasonCodeButton.length;i++){
					var style = reasonCodeButton[i].getStyle()
				if(style == "Reject")	
				 {	
					var selectedReasonCode = reasonCodeButton[i].getText()
					selectedReasonCode  = selectedReasonCode.split('(')
					
					selectedReasonCode  = selectedReasonCode[0]
					var Equipmentdesc = equipmentdesc(selectedEquipment,Equipmentdesc)
					insertEquipmentReasonCode(selectedEquipment,selectedReasonCode,Equipmentdesc);
					console.log('selected Multiple ReasonCode --', selectedReasonCode);
					console.log('selectedEquipment single--', selectedEquipment);
					if(Reason==""){
						Reason=Reason+selectedReasonCode;
					}else{
						Reason=Reason+','+selectedReasonCode;
					}
					result.push(selectedReasonCode);
					
				 }
								
						}
				
				/*for(var i=0;i<result.length;i++){
					if(Reason==""){
						Reason=Reason+result[i];
					}else{
						Reason=Reason+','+result[i];
					}
				}	*/
				sendmail(Equipment,Reason)
			}
			else if(oButton1.getStyle() == "Default" && oButton2.getStyle() == "Default"){
				//alert("Please select any button")
				mbox("INFO","MultipleSelection", "Please select  buttons MultipleDefects/SingleMould OR MultipleMould/SingleDefects");
			}
				//insertEquipmentReasonCode(selectedEquipment,selectedReasonCode);
				console.log('selectedEquipment--', selectedEquipment);
				console.log('selectedReasonCode--', selectedReasonCode);
				reasonCodeGroupBy();
				//cancelButton.setEnabled(false);
		        for(var t=0;t<equipmentButton.length;t++){
		        	equipmentButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)	
		        	equipmentButton[t].setEnabled(true)	
		        	
		        }
		        for(var t=0;t<reasonCodeButton.length;t++){
		        	reasonCodeButton[t].setEnabled(true)
		        	reasonCodeButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)	
		        }
		        //layoutUnit.removeAllRows()
		       // layoutUnit.createRow("",oButton1,oButton2,'');
		        oButton1.setStyle(sap.ui.commons.ButtonStyle.Default);
		        oButton2.setStyle(sap.ui.commons.ButtonStyle.Default);
			}
		});
		
		/*var oRtt = new sap.ui.commons.RichTooltip(
				//'Rtt-Change',
				{title: 'Multiple Selection Button',
				text:"If you like to change this MultipleEquipment press this button. If not, don't press it.",
				
				});*/
		function sendmail(Equipment,Reason) {
			
			var emailBody="Dear Sir,"+'%0A';
			emailBody=emailBody+'%0A'+"Defect have been logged against to following Mold::";
			emailBody=emailBody+'%0A'+"Defect Name :"+"%09"+Reason; 
			//emailBody=emailBody+'%0A';
			emailBody=emailBody+'%0A'+"Mold :"+"%09"+Equipment; 
			emailBody=emailBody+'%0A'+'%0A'+"Regards,";
			emailBody=emailBody+'%0A'+"NGIMES";
			
			var emailsubject = "Equipment Defects Notification";
			var emailtoAddressList = "kishore@atachisystems.com,Hari@atachisystems.com,VenkataRamana@atachisystems.com";	
			
		 var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/sendemail?';
	    	
	    	aUrl1=aUrl1+"flag="+"post";
	    	aUrl1=aUrl1+"&body="+emailBody;
	    	aUrl1=aUrl1+"&subject="+emailsubject;
	    	aUrl1=aUrl1+"&toAddresList="+emailtoAddressList;
	    	aUrl1=aUrl1+"&fromAddress="+"ngimes@atachisystems.com";
	        console.log("passing params as data::"+aUrl1);
	        $.ajax({
	            url : aUrl1,
	            method : 'POST',
	            success : function(myTxt) {
	          	//alert(myTxt);
	          	  console.log(myTxt);
	          	  if(myTxt=="Email Sent"){
	          		  //alert("Email Sent success");
	          		 }
	            },
	          	      
	            error : function(jqXHR, textStatus, errorThrown) {
	                  if (jqXHR.responseText == undefined) {
	                  	console.log('undefined value from server');
	                  } else {
	                  	console.log(jqXHR.responseText);
	                  }
	            }
	      })
		}
		var oButton1 = new sap.ui.commons.Button({
			//id : 'B-Change',
			text : 'MultipleDefects/SingleMould',
			
			
			width: "auto",
			//tooltip : oRtt,
 
		
			press : function(){
				layoutUnit.removeAllRows()
				layoutUnit.createRow("",oButton1,oButton2,'');
				layoutUnit.createRow(reasonCodeCell);
		        layoutUnit.createRow(equipmentCell);
		        layoutUnit.createRow("");
		        layoutUnit.createRow(saveButton,'','',cancelButton);
		        layoutUnit.createRow(equipmentDefectsCell);
		        oButton1.setStyle(sap.ui.commons.ButtonStyle.Accept);
		        oButton2.setStyle(sap.ui.commons.ButtonStyle.Default);
		        
				var oCore = sap.ui.getCore();
				
				
					for(var t=0;t<reasonCodeButton.length;t++){
						reasonCodeButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)	
						reasonCodeButton[t].setEnabled(true)	
			        	
			        }
			        for(var t=0;t<equipmentButton.length;t++){
			        	equipmentButton[t].setEnabled(true)	
			        	equipmentButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)
			        }
					
					//oRtt.setText("If you not like to change these data press this button. If you still want to change, don't press it.");
					
					//oRtt.setText("If you Selected Multiple Equipment Press MultipleReasonButton it Changed to MultipleEquipment");
					
			}
			});
		
		
		var oButton2 = new sap.ui.commons.Button({
			
			text : 'MultipleMould/SingleDefects',
			
			width: "auto",
			//tooltip : oRtt,
 
		
			press : function(){
				
				layoutUnit.removeAllRows()
				layoutUnit.createRow("",oButton1,oButton2,'');
				//layoutUnit.removeAll();
		        layoutUnit.createRow(equipmentCell);
		        layoutUnit.createRow(reasonCodeCell);
		        layoutUnit.createRow("");
		        layoutUnit.createRow(saveButton,'','',cancelButton);
		        layoutUnit.createRow(equipmentDefectsCell);
		        oButton2.setStyle(sap.ui.commons.ButtonStyle.Accept);
		        oButton1.setStyle(sap.ui.commons.ButtonStyle.Default);
				var oCore = sap.ui.getCore();
				
					
					for(var k=0;k<equipmentButton.length;k++){
			        	equipmentButton[k].setStyle(sap.ui.commons.ButtonStyle.Default)	
			        	equipmentButton[k].setEnabled(true)
			        	
			        }
			        for(var m=0;m<reasonCodeButton.length;m++){
			        	reasonCodeButton[m].setEnabled(true)	
			        	reasonCodeButton[m].setStyle(sap.ui.commons.ButtonStyle.Default)	
			        }
					
					//oRtt.setText("If you like to change these data press this button. If not, don't press it.");
					
					//oRtt.setText("If you Selected Multiple Reason Press MultipleEquipmentButton it Changed to MultipleReason");
				//}
			}
			});
		

		
		var cancelButton = new sap.ui.commons.Button({
			text : "Cancel",
			style : sap.ui.commons.ButtonStyle.Accept,
			enabled: false,
			press : function(){
				
				for(var t=0;t<equipmentButton.length;t++){
					equipmentButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)
					equipmentButton[t].setEnabled(true);
		        }
		        for(var t=0;t<reasonCodeButton.length;t++){
		        	reasonCodeButton[t].setEnabled(true);
		        	reasonCodeButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)

		        }
		        oButton1.setStyle(sap.ui.commons.ButtonStyle.Default);
		        oButton2.setStyle(sap.ui.commons.ButtonStyle.Default);
			}
		});
		//Buttons or vars end
		
		//Functions start
		reasonCodeGroupBy();
		getEquipmentname();
		//var count=0;
	    function getEquipmentname(){ 
	    	
	    	var viewData = {};
			viewData.EntityName = "Equipment";
			//viewData.Condition = {};
			viewData.Projection = {EquipmentName:true,EquipmentId:true};
			viewData.schemaName = schemaPackName;
			viewData.cdsName = cdsName;
			//equipmentNameModel = new sap.ui.model.json.JSONModel();
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",

				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
				async:false,
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
					},
					complete : function(data) {
						sap.ui.core.BusyIndicator.hide();
					},
					success : function(data) {
						console.log('equipmentButton.length: ',equipmentButton.length);
						if(equipmentButton.length>0){
							
							console.log('Restting equip arry11');
							equipmentButton= null;
							equipmentButton= [];
							equipmentButton.length= 0;
								
						}
											
						for(var i=0; i<data.length;i++){
							if(i == 0){
								console.log('Restting equip arry 1234');
								equipmentButton= null;
								equipmentButton= [];
								equipmentButton.length= 0;
							}
							console.log("Equipments: "+data[i].EquipmentName);
							
							equipmentButton[i] = new sap.ui.commons.Button({
								text: data[i].EquipmentName,
								width: "120px",
							    height: "50px",
								press:selectedEquipmentName
							  });
						}
						if(equipmentButton.length>0){
							
							console.log('Inside row create');
							var equipLength=equipmentButton.length;
							
							console.log('equipLength',equipLength);
							var lengthvar = equipLength/5;
							
							console.log('lengthvar',lengthvar);
							//var isff =isFloat(lengthvar);
							
							lengthvar =parseInt(lengthvar);
							
							console.log('afteeer lengthvar',lengthvar);
							
							for(var j=0; j<equipmentButton.length;j++){
								equipmentLayout.createRow(equipmentButton[j],equipmentButton[j+1],equipmentButton[j+2],equipmentButton[j+3],equipmentButton[j+4]);
								
								j=j+4;
								
							}
						}
						//equipmentLayout.createRow(equipmentButton[i]);
						/*if(data.length>5){
							equipmentLayout.createRow(equipmentButton[i]);
						}*/
						//getReasonCodename();
						
						},
				error : function(response) {
					console.log("Request Failed==>",response);
					if (response.responseText.indexOf('<html>') == -1)
						ServerResponse.setText(JSON.stringify(response.responseText));
					else
						ServerResponse.setText("Invalid Service Name");
				},

			});
	    }
		
	    
	
	    
	    
	    
	    
	    // Reason Codes function - start
	    function getReasonCodename(){ 
	    	
	    	var viewData = {};
			viewData.EntityName = "ReasonCodes";
			viewData.Condition = [{ColumnName : "Category",Value : "EQUIPMENT MAINTENANCE"}]
			viewData.Projection = {ReasonCodesName:true};
			viewData.schemaName = schemaPackName;
			viewData.cdsName = cdsName;
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",

				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
				async:false,
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
				},
				complete : function(data) {
						sap.ui.core.BusyIndicator.hide();
				},
				success : function(reasonCodearr) {
					console.log('reasonCodeButton.length: ',reasonCodeButton.length);
					if(reasonCodeButton.length > 0){
						console.log('Restting reasonCodeButton arry');
						reasonCodeButton = null;
						reasonCodeButton = [];
						reasonCodeButton.length= 0;
							
					}
					//reasonCodePanel.setTitle(new sap.ui.core.Title({text : "Reason Codes"}));						
					//reasonCodePanel.removeAllContent();
					reasonCodeLayout.removeAllRows();
					//reasonCodePanel.addContent(reasonCodeLayout);
					
					for(var i=0; i<reasonCodearr.length;i++){
						
						
						console.log("reasonCDGrparr.length : ",reasonCDGrparr.length);
						
						console.log("reasonCodearr.length : ",reasonCodearr.length);
						
						
						
						var Rccnt = 0;
						
						var temp=true;
						//if(reasonCDGrparr.length>0){
							//for(var reasnCnt=0; reasnCnt<reasonCDGrparr.length;reasnCnt++){
								
								var ReasonCodeName = reasonCodearr[i].ReasonCodesName
								
								console.log('ReasonCodeName:',ReasonCodeName)
								
								for(var open = 0;open<reasonCDGrparr.length;open++)
									{
									 if(reasonCDGrparr[open].ReasonCodeName ==ReasonCodeName )
										{
											Rccnt = reasonCDGrparr[open].RCCNT
											break;
										}
 
									}
								
								
								//var Reasonnameindex = reasonCodearr.findIndex(ReasonCodeName).ReasonCodeName
								
							   //console.log('Reasonnameindex:',Reasonnameindex)
								
								//if(reasonCodearr[reasnCnt].ReasonCodesName === reasonCDGrparr[reasnCnt].ReasonCodeName){
									
									
									
									reasonCodeButton[i] = new sap.ui.commons.Button({
										text: reasonCodearr[i].ReasonCodesName+'('+Rccnt+')',
										width: "140px",
									    height: "50px",
										//checked: stringToBoolean("1"
										press: getReasonCode
									  });
									
								//} 
								
							//}
							
						//}
						/*
						if(temp){
							console.log("Reason Codes names in for else : "+reasonCodearr[i].ReasonCodesName);
							reasonCodeButton[i] = new sap.ui.commons.Button({
								text: reasonCodearr[i].ReasonCodesName+'(0)',
								width: "120px",
							    height: "50px",
								//checked: stringToBoolean("1")
								press: getReasonCode
							  });
						}*/
						
						
						
						
						
						
						/*
							if(i<reasonCDGrparr.length){
								
								console.log("i val in : ",i);
								
								console.log("Reason Codes : "+reasonCodearr[i].ReasonCodesName);
								console.log("reasonCDGrparr rrr: "+reasonCDGrparr[i].ReasonCodeName);
								console.log("reasonCDGrparr eeww: "+reasonCDGrparr[i].RCCNT);
								
							
								
								reasonCodeButton[i] = new sap.ui.commons.Button({
									//text: reasonCDGrparr[i].ReasonCodeName+'('+reasonCDGrparr[i].RCCNT+')',
									
									text: reasonCDGrparr[i].ReasonCodeName+'('+reasonCDGrparr[i].RCCNT+')',
									
									
									width: "120px",
								    height: "50px",
									//checked: stringToBoolean("1")
									press: getReasonCode
								  });
							
								
								
								
							}else{
								
								console.log("Reason Codes else: "+reasonCodearr[i].ReasonCodesName);
								console.log("reasonCDGrparr rrr else: ");
								
								
								
								reasonCodeButton[i] = new sap.ui.commons.Button({
									text: reasonCodearr[i].ReasonCodesName+'(0)',
									width: "100px",
								    height: "50px",
									//checked: stringToBoolean("1")
									press: getReasonCode
								  });
							}
							
							*/
							//reasonCodeLayout.createRow(reasonCodeButton[i]);
						}
					if(reasonCodeButton.length>0){
						
						console.log('Inside row create');
						var equipLength=reasonCodeButton.length;
						
						console.log('equipLength',equipLength);
						var lengthvar = equipLength/5;
						
						console.log('lengthvar',lengthvar);
						//var isff =isFloat(lengthvar);
						
						lengthvar =parseInt(lengthvar);
						
						console.log('afteeer lengthvar',lengthvar);
						
						for(var j=0; j<reasonCodeButton.length;j++){
							//equipmentButton[j].setEnabled(false);
							reasonCodeLayout.createRow(reasonCodeButton[j],reasonCodeButton[j+1],reasonCodeButton[j+2],reasonCodeButton[j+3],reasonCodeButton[j+4]);
							
							j=j+4;
							//j=j++;
						}
					}
					/*for(var i=0; i<reasonCodearr.length;i++){
							console.log("Reason Codes : "+reasonCodearr[i].ReasonCodesName);
							console.log("reasonCDGrparr rrr: "+reasonCDGrparr[i].ReasonCodeName);
							console.log("reasonCDGrparr eeww: "+reasonCDGrparr[i].RCCNT);
							reasonCodeButton[i] = new sap.ui.commons.Button({
								text: reasonCDGrparr[i].ReasonCodeName+'('+reasonCDGrparr[i].RCCNT+')',
								width: "100px",
							    height: "50px",
								//checked: stringToBoolean("1")
								press: getReasonCode
							  });
							
							reasonCodeLayout.createRow(reasonCodeButton[i]);
						}*/
					equipmenDefects();
				},
				error : function(response) {
					console.log("Request Failed==>",response);
					if (response.responseText.indexOf('<html>') == -1)
						ServerResponse.setText(JSON.stringify(response.responseText));
					else
						ServerResponse.setText("Invalid Service Name");
				},

			});
	    }
	    
	    // Reason codes function - end
	    // Equipment Wise Defects - start
	    
	    function equipmenDefects(){
	    	
			var removeDuplicateArray = [];
			var onChangeLoad = {};
			//onChangeLoad.EntityName = "EquipmentDefects";
			onChangeLoad.schemaName = schemaPackName;
			onChangeLoad.cdsName = cdsName;
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/shopfloor/SelectEquipmentData.xsjs",
				contentType : "application/json",
				data : JSON.stringify(onChangeLoad),
				dataType : "json",
				async:false,
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
				},
				complete : function(data) {
					sap.ui.core.BusyIndicator.hide();
				},
				success : function(datavalue) {
					console.log("datavalue", datavalue);
					if(datavalue.length>0)
					{
						equipmentDefectsModel.setData({
						rows : datavalue,
						equipmentDefectsCols : equipmentDefectsCols
					});
					equipmentDefectsTable.setModel(equipmentDefectsModel);
					equipmentDefectsTable.bindAggregation("columns","/equipmentDefectsCols/colls",
									function(sId,oContext) {
										var textTV = new sap.ui.commons.TextView();
										var bindString = oContext.getProperty("BindingAttribute");
										return new sap.ui.table.Column(
												sId,
												{
													label : "{ColumnName}",
													template : textTV.bindText(bindString),
													sortProperty : bindString,
													filterProperty : bindString
												});
									});

					equipmentDefectsTable.bindRows("/rows");

				}else{
					equipmentDefectsTable.bindRows("");
					//stockMasterDataTable.bindRows("");
				}
					},error : function(response) {
							console.log("Request Failed==>",response);
						}
				});
		}
	    function reasonCodeGroupBy(){
	    	
			var removeDuplicateArray = [];
			var onChangeLoad = {};
			onChangeLoad.EntityName = "EquipmentDefects";
			onChangeLoad.schemaName = schemaPackName;
			onChangeLoad.cdsName = cdsName;
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/shopfloor/ReasonCodeGroupByMultiselection.xsjs",
				contentType : "application/json",
				data : JSON.stringify(onChangeLoad),
				dataType : "json",
				async:false,
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
				},
				complete : function(data) {
					sap.ui.core.BusyIndicator.hide();
				},
				success : function(datavalue) {
					console.log("reasonCodeGroupBy: ", datavalue);
					reasonCDGrparr =datavalue;
					/*if(datavalue.length>0)
					{
						equipmentDefectsModel.setData({
							rows : datavalue,
							equipmentDefectsCols : equipmentDefectsCols
						});
					}*/
					getReasonCodename();
				},error : function(response) {
						console.log("Request Failed==>",response);
				}
				});
		}
	    
	    
	    function selectedEquipmentName(event) {
	        var attrName = event.getSource().getText();
	        var count=0;
	        selectedEquipment = attrName;
	        //var gValue = event.getSource().getValue();
	        var Id1 = event.getSource().getId();
	        
	        cancelButton.setEnabled(true);
	        
	            var MultipleMouldstyle = oButton2.getStyle()
	        
	        	//if(oButton1.getText() == 'MultipleDefects/SingleMould')	{
	        	if(MultipleMouldstyle == "Accept")	{
	        		for(var t=0;t<equipmentButton.length;t++){
	        		if(equipmentButton[t].getText() == attrName){
		        		console.log('equipmentButton: ',equipmentButton[t].setEnabled(true));
		        		equipmentButton[t].setStyle(sap.ui.commons.ButtonStyle.Reject)
		        		var style = equipmentButton[t].getStyle()
		        		console.log('style',style)
		        		if(style == "Reject")	{
		        			count++;
		        		}
		        		
		        		
		        		
		        	}
		        	console.log('equipmentButton: ',equipmentButton[t].getText());
	        		}	
	        		//console.log("count value issss  ::: "+count);
	        	}
	        	
	        	else {
	        	
	    	        console.log('--------selectedEquipment---------', selectedEquipment);
	    	        for(var t=0;t<equipmentButton.length;t++){
	    	        	if(equipmentButton[t].getText() != attrName){
	    	        		console.log('equipmentButton: ',equipmentButton[t].setEnabled(false));
	    	        		count++;
	    	        	}
	    	        	console.log('equipmentButton: ',equipmentButton[t].getText());
	    	        }
	    	        
	        }
	        	console.log("count value issss  ::: "+count);
	      }
	    
	    
	    
	    
	    
	    console.log("count value issssssssssss"+count);
	   
	    
	    function getReasonCode(event) {

	    	var attrName = event.getSource().getText();
	        
	    	var splitarr = attrName.split('('); 
	    	
	        selectedReasonCode = splitarr[0];
	        cancelButton.setEnabled(true);
	        
	        var MultipleReasonstyle = oButton1.getStyle()
	        console.log('selected reasonCodeButton splitarr1--', selectedReasonCode);
	        
	        for(var t=0;t<reasonCodeButton.length;t++){
	        	//if(oButton1.getText() == 'MultipleMoulds/SingleDefect')	{
	        	if(MultipleReasonstyle == "Accept")	{
	        		if(reasonCodeButton[t].getText() == attrName){
		        		console.log('equipmentButton: ',reasonCodeButton[t].setEnabled(true));
		        		reasonCodeButton[t].setStyle(sap.ui.commons.ButtonStyle.Reject)
		        		var style = reasonCodeButton[t].getStyle()
		        		console.log('style',style)
		        	}
	        	}
	        	else {
	        		var temp =reasonCodeButton[t].getText().split('(');
		        	var looparr=temp[0];
		        	
		        	if(looparr != selectedReasonCode){
		        		console.log('reasonCodeButton: ',reasonCodeButton[t].setEnabled(false));
	
		        	}
	        	}
 
	        	 
	        	
	        	console.log('reasonCodeButton: ',reasonCodeButton[t].getText());
	        }
	        console.log('selectedReasonCode--', selectedReasonCode);
		  }
	    
	    function insertEquipmentReasonCode(equpID,ResnCd,Equipmentdesc){
	    	
	    	var epmentID = equpID;
	    	var resnCodeName = ResnCd;
	    	var epmentdesc = Equipmentdesc;
	    	var problemUrl = '/'+schemaPackName+'/xsds/shopfloor/InsertEquipmenDefectsLog.xsjs';
	    	
	    	 var viewData = {};
	    	    viewData.euipmentID = epmentID;
	    	    viewData.reasonCodeName = resnCodeName;
	    	    viewData.ReasonCodesDescription = epmentdesc;
	    	    viewData.sessionUserId = sessionUserId;
	    	    viewData.schemaName = schemaPackName;
	    	    viewData.cdsName = cdsName;
	    	$.ajax({
	    		method : 'POST',
	    		url : problemUrl,
	    		contentType : "application/json",
	    		data : JSON.stringify(viewData),
	    		beforeSend : function(data) {
	    			sap.ui.core.BusyIndicator.show(0);
	    		},
	    		complete : function(data) {
	    			sap.ui.core.BusyIndicator.hide();
	    		},
	    		async:false,
	    		success : function(response) {
	    			
	    			console.log("Entered into Success "+response);
	    			equipmenDefects();
	    			
	    		},
	    		error : function(jqXHR, textStatus,errorThrown) {/*
	    			if (jqXHR.responseText == undefined) {
	    				oResult.setText('undefined value from server');
	    			} else {

	    				oResult.setText(jqXHR.responseText);
	    			}
	    		*/}
	    	});
	    }
	    
	    function equipmentdesc(selectedEquipment) {
		   	 
			 var EquipmentDesc;
		     var oAttributeMapData = {};
				oAttributeMapData.EntityName = "Equipment";
				oAttributeMapData.Condition =  [{ColumnName : "EquipmentName",Value : selectedEquipment}];
				oAttributeMapData.Projection = {
						EquipmentDescription : true
				};
				oAttributeMapData.schemaName = schemaPackName;
				oAttributeMapData.cdsName = cdsName;
				$.ajax({type : "POST",url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
					contentType : "application/json",
					data : JSON.stringify(oAttributeMapData),
					dataType : "json",
					async:false,
					beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) 
					{
						EquipmentDesc = data[0].EquipmentDescription;
						
						
				    },
					error : function(response) {
						console.log("Request Failed==>",response);
						if (response.responseText.indexOf('<html>') == -1)
							ServerResponse.setText(JSON.stringify(response.responseText));
						else
							ServerResponse.setText("Invalid Service Name");
					},
					
			  });
				return EquipmentDesc ;
				
		    }
	    // Equipment Wise Defects - end
	    
		// Functions end
		
		// Kishore Changes end
		
			var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '1140px',
			columns : 8,
			widths : [ '180px', '200px', '200px', '130px','120px', '120px','80px','100px']});
		
			layoutUnit.removeAllRows();
	        //Kishore code start
			
			//equipmentDefectsLayout.createRow(equipmentDefectsTable);
			
	        equipmentPanel.setTitle(new sap.ui.core.Title({text : "Equipments"}));
	        equipmentPanel.removeAllContent();
			equipmentPanel.addContent(equipmentLayout);
			
			reasonCodePanel.setTitle(new sap.ui.core.Title({text : "Reason Codes"}));						
			reasonCodePanel.removeAllContent();
			reasonCodePanel.addContent(reasonCodeLayout);
			
			var reasonCodeCell = new sap.ui.commons.layout.MatrixLayoutCell();
			reasonCodeCell.setColSpan(10);
			reasonCodeCell.addContent(reasonCodePanel);
			
			equipmentDefectsPanel.setTitle(new sap.ui.core.Title({text : "Equipment Wise Reason Codes"}));						
			equipmentDefectsPanel.removeAllContent();
			equipmentDefectsPanel.addContent(equipmentDefectsTable);
			
			
			var equipmentDefectsCell = new sap.ui.commons.layout.MatrixLayoutCell();
			equipmentDefectsCell.setColSpan(10);
			equipmentDefectsCell.addContent(equipmentDefectsPanel);
			
			
//	        layoutUnit.createRow(equipmentCell);
//	        layoutUnit.createRow(reasonCodeCell);
			
			layoutUnit.createRow("",oButton1,oButton2,'');
	        /*
			layoutUnit.createRow(reasonCodeCell);
	        layoutUnit.createRow(equipmentCell);
			
	        layoutUnit.createRow("");
	        layoutUnit.createRow(saveButton,'','',cancelButton);
	        layoutUnit.createRow(equipmentDefectsCell);
		*/
	        return layoutUnit;
	}
});