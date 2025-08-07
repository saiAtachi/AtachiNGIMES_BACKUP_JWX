sap.ui.jsview("problem.base.shopfloor.Box_Contents", {
	getControllerName : function() 
	{
		return "problem.base.shopfloor.Box_Contents";
	},
	createContent : function(oController) 
	{
		var ServerResponse = sap.ui.getCore().byId("ServerResponse");
		var btnClicked='';
		var btnStatus= '';
		var btnSearchClicked = '';
		if(ServerResponse === undefined)
		ServerResponse = new sap.ui.commons.TextView("ServerResponse",{
			tooltip : "Results"	});
		ServerResponse.setText("");
		 var consumedCols = {
					"cols" : [
							{
								"ColumnName" : "Box Number",
								"BindingAttribute" : "BoxNumber/BoxNumber",
								"width": "130px"
							},{
						         "ColumnName" : "Unit Number",
								 "BindingAttribute" : "UnitKey/UnitNumber",
								  "width": "130px"
						    },{
								"ColumnName" : "Creation User",
								"BindingAttribute" : "BoxNumber/CreationUser",
									"width": "130px"
							},{
								"ColumnName" : "Creation Time",
								"BindingAttribute" : "BoxNumber/CreationTime",
									"width": "130px"
							},{
								"ColumnName" : "Close User",
								"BindingAttribute" : "BoxNumber/CloseUser",
									"width": "130px"
							},{
								"ColumnName" : "Close Time",
								"BindingAttribute" : "BoxNumber/CloseTime",
									"width": "130px"
							},{
								"ColumnName" : "ReOpen User",
								"BindingAttribute" : "BoxNumber/ReOpenUser",
									"width": "130px"
							},{
								"ColumnName" : "ReOpen Time",
								"BindingAttribute" : "BoxNumber/ReOpenTime",
									"width": "130px"
							},{
								"ColumnName" : "Add User",
								"BindingAttribute" : "AddUser",
									"width": "130px"
							},{
								"ColumnName" : "Add Time",
								"BindingAttribute" : "AddTime","width": "140px"
							},{
								"ColumnName" : "Removal User",
								"BindingAttribute" : "RemovalUser","width": "130px"
							},{
								"ColumnName" : "Removal Time",
								"BindingAttribute" : "RemovalTime","width": "130px"
								
							},{
								"ColumnName" : "Status",
								"BindingAttribute" : "BoxNumber/Status",
								"width": "130px"
								
							}
							
							]
				};
		 var consumedCols1 = {
					"cols1" : [
							{
								"ColumnName" : "Box Number",
								"BindingAttribute" : "BoxNumber/BoxNumber",
								"width": "130px"
							},{
						         "ColumnName" : "Action User",
								 "BindingAttribute" : "ActionUser",
								  "width": "130px"
						    },{
								"ColumnName" : "Action Taken",
								"BindingAttribute" : "Action",
									"width": "130px"
							},{
								"ColumnName" : "Action Date",
								"BindingAttribute" : "ActionDate",
									"width": "130px"
							},{
								"ColumnName" : "BoxContent Tracking Number",
								"BindingAttribute" : "BoxContentTrackingNumber",
									"width": "130px"
							}]
				};
		  
		  
		 //var layoutUnit = new sap.ui.commons.layout.MatrixLayout();
		var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '1000px',
			columns : 6,
			widths : [ '500px', '120px', '100px','100px', '100px', '100px']

		});
		
		layoutunitCell = new sap.ui.commons.layout.MatrixLayoutCell();
		layoutunitCell.setColSpan(6);
		
		var layoutUnit1 = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '700px',
			columns : 6,
			widths : [ '100px', '120px', '100px', '100px', '100px', '100px']
		});
	
		var unitNumberLabel = new sap.ui.commons.Label({
			text : "Unit Number:",
			required : true
		});
		
		unitNumberTF  = new sap.ui.commons.TextField({
			width: '120px'
		});
		
		unitNumberBtn  = new sap.ui.commons.Button({text:"Box Search",style : sap.ui.commons.ButtonStyle.Accept,width: '92px',press:function()
	    	{
			btnSearchClicked = 'GetData';
			unitNumberBtn.setEnabled(false);
			onChangeUnitNumber();
			onChangeHistory();
			unitNumberBtn.setEnabled(true);
	    	}
		
		});
		
		var boxNumberLabel = new sap.ui.commons.Label({
			text : "Box Number:",
			required : true
		});
		
		boxNumberTF  = new sap.ui.commons.TextField({
			width: '120px'
		});
		
		newBoxBtn  = new sap.ui.commons.Button({text:"New Box",style : sap.ui.commons.ButtonStyle.Accept,width: '92px',press:function()
	    {	
			btnClicked = 'New Box';
			btnSearchClicked = '';
			btnStatus = 'Open';
			
			newBoxBtn.setEnabled(false);
			if(validatingFields()){
	        	ServerResponse.setText("");
				creatingNewBox();
			}else						    	    	
    	    	  ServerResponse.setText("Please Enter the Box Number.");
    	}
		
		});
		
		closeBtn  = new sap.ui.commons.Button({text:"Close",style : sap.ui.commons.ButtonStyle.Accept,width: '92px',press:function()
	    {					    	
			btnClicked = 'Close';
			btnStatus = 'Close';
			closeBtn.setEnabled(false);
			
			if(validatingFields()){
	        	ServerResponse.setText("");
				//clearAllfields();
				creatingNewBox();
			}else						    	    	
    	    	  ServerResponse.setText("Please Enter the Box Number.");
		    	    	
	    	}
		
		});
		
		
		openBtn  = new sap.ui.commons.Button({text:"ReOpen",style : sap.ui.commons.ButtonStyle.Accept,width: '92px',press:function()
	    {				
			btnClicked = 'ReOpen';
			btnStatus = 'ReOpen';
			openBtn.setEnabled(false);
			
			if(validatingFields()){
	        	ServerResponse.setText("");
				creatingNewBox();
			}else						    	    	
    	    	  ServerResponse.setText("Please Enter the Box Number.");
		    	    	
	    }
		
		});
		
		addBtn  = new sap.ui.commons.Button({text:"Add",style : sap.ui.commons.ButtonStyle.Accept,width: '92px',press:function()
	    {					 
			btnClicked = 'Add';
			addBtn.setEnabled(false);
			
			if(validatingFields()){
	        	ServerResponse.setText("");
				creatingNewBox();
			}else						    	    	
    	    	  ServerResponse.setText("Please Enter the Box Number.");
		    	    	
	    }
		
		});
		
		
		removeBtn  = new sap.ui.commons.Button({text:"Remove",style : sap.ui.commons.ButtonStyle.Accept,width: '92px',press:function()
	    {			
			btnClicked = 'Remove';
			btnStatus = 'Remove';
			
			removeBtn.setEnabled(false);
			if(validatingFields()){
	        	ServerResponse.setText("");
				creatingNewBox();
			}else						    	    	
    	    	  ServerResponse.setText("Please Enter the Box Number.");
		    	    	
	    }
		
		});
		
		removeUnitBtn  = new sap.ui.commons.Button({text:"RemoveUnit",style : sap.ui.commons.ButtonStyle.Accept,width: '92px',press:function()
		    {			
				btnClicked = 'RemoveUnit';
				btnStatus = 'RemoveUnit';
				
				removeUnitBtn.setEnabled(false);
				if(validatingFields()){
		        	ServerResponse.setText("");
					creatingNewBox();
				}else						    	    	
	    	    	  ServerResponse.setText("Please Enter the Box Number.");
			    	    	
		    }
			
			});

		
		var unitStatusDataTable = new sap.ui.table.DataTable({
			title: "Box Content Details",
			visibleRowCount : 6,
			selectionMode : sap.ui.table.SelectionMode.Single,
			editable : true
		});
		
		var boxHistoryTable = new sap.ui.table.DataTable({
			title: "Box History",
			visibleRowCount : 6,
			selectionMode : sap.ui.table.SelectionMode.Single,
			editable : true
		});

	
        // All Funtions -- Start
		function validatingFields(){
			console.log("In validatingFields start");
			console.log("unitNumberTF.getValue(): ",unitNumberTF.getValue(),"boxNumberTF.getValue(): ",boxNumberTF.getValue());
			
			if(unitNumberTF.getValue()!=null && unitNumberTF.getValue()!='' &&
	        		boxNumberTF.getValue()!=null && boxNumberTF.getValue()!='' && btnClicked != 'New Box'){
				return true;
    			
    	    }else if(unitNumberTF.getValue()!=null && unitNumberTF.getValue()!='' &&
	        		(boxNumberTF.getValue() !=null && boxNumberTF.getValue()!='') && btnClicked == 'New Box'){
    	    	sap.ui.commons.MessageBox.show("Box Number Field Must Be Empty When Creating New Box. It Is An Auto Genrated Number.","ERROR","New Box");
	    		newBoxBtn.setEnabled(true);
	    		closeBtn.setEnabled(true);
	    		openBtn.setEnabled(true);
	    		addBtn.setEnabled(true);
	    		removeBtn.setEnabled(true);
	    		removeUnitBtn.setEnabled(true);
    			
    	    }else if(unitNumberTF.getValue()!=null && unitNumberTF.getValue()!='' &&
	        		(boxNumberTF.getValue()==null || boxNumberTF.getValue() =='') && btnClicked == 'New Box'){
				return true;
    			
    	    }else{	
    	    	if((boxNumberTF.getValue() == null || boxNumberTF.getValue() == '') && btnClicked != 'New Box'){
    	    		sap.ui.commons.MessageBox.show("Please Enter Any Box Number.","ERROR","Box Contents");
    	    		newBoxBtn.setEnabled(true);
    	    		closeBtn.setEnabled(true);
    	    		openBtn.setEnabled(true);
    	    		addBtn.setEnabled(true);
    	    		removeBtn.setEnabled(true);
    	    		removeUnitBtn.setEnabled(true);
    	    	}else if(unitNumberTF.getValue() == null || unitNumberTF.getValue() == ''){
    	    		sap.ui.commons.MessageBox.show("Please Enter Any Unit Number.","ERROR","Box Contents");
    	    		newBoxBtn.setEnabled(true);
    	    		closeBtn.setEnabled(true);
    	    		openBtn.setEnabled(true);
    	    		addBtn.setEnabled(true);
    	    		removeBtn.setEnabled(true);
    	    		removeUnitBtn.setEnabled(true);
    	    	}
    	    	
    	    }
			console.log("In validatingFields end");
		}
		function validatingBoxData(){
           	ServerResponse.setText("");
         	var boxNumber=boxNumberTF.getValue();
			var conModel = new sap.ui.model.json.JSONModel();
            var viewData = {};
		    viewData.EntityName = "Box";
		    	if(boxNumber!=null && boxNumber!="")
		    		viewData.Match      = {BoxNumber : boxNumber};
		    	viewData.Projection = {BoxNumber:true};
        		$.ajax({
					type : "POST",
					url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
    				contentType : "application/json",
    				data : JSON.stringify(viewData),dataType : "json",
					beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue) 
					{
						if(unitDatavalue!=null && unitDatavalue.length > 0){
							if(unitDatavalue[0].BoxNumber == boxNumber && btnClicked =='New Box'){
								sap.ui.commons.MessageBox.show("Please Box Number Is Already Existed. Please Create Another Box.","ERROR","New Box");
								return false;
							}else{
								return true;
							}
						}else{
							return true;
						}
						unitNumberBtn.setEnabled(true);
					},error : function(response) {
						console.log("Request Failed==>",response);
						if (response.responseText.indexOf('<html>') == -1)
							ServerResponse.setText(JSON.stringify(response.responseText));
						else
							ServerResponse.setText("Invalid Service Name");
                 }
				
				});
		}
		 function clearAllfields()
		 {
			    ServerResponse.setText("");
				unitStatusDataTable.destroyNoData();
		  		unitStatusDataTable.clearSelection();
		  		
		  		boxHistoryTable.destroyNoData();
		  		boxHistoryTable.clearSelection();
		 }
             clearAllfields();

             unitStatusDataTable.attachRowSelect(function(event) {
        		 var selectedRowIndex   =  event.getParameter("rowContext");
        		 var data               =  unitStatusDataTable.getModel();
        		 var boxnumber          =  data.getProperty("BoxNumber/BoxNumber", selectedRowIndex);
        		 var unitnumber         =  data.getProperty("UnitKey/UnitNumber", selectedRowIndex);
        		 console.log("boxnumber:"+boxnumber+""+unitnumber);
        		 boxNumberTF.setValue(boxnumber);
        		 unitNumberTF.setValue(unitnumber);
        		
        	 });  
         function creatingNewBox()
         {
        	 console.log("In creatingNewBox() start");
        	 console.log("btnClicked: ",btnClicked);
        	 var unitNumber=unitNumberTF.getValue();
        	  var viewData = {};
        	  viewData.unitNumber = unitNumber;
        	  viewData.boxNumber = boxNumberTF.getValue();
        	  
        	  viewData.userId = sessionUserId.toString();
        	  viewData.btnClicked = btnClicked;
        	  viewData.btnStatusBtn = btnStatus;
        	  
        	  $.ajax({
 					type : "POST",
 					url : "/AtachiNGIMES/xsds/shopfloor/CreateBoxContent.xsjs",
     				contentType : "application/json",
     				data : JSON.stringify(viewData),dataType : "json",
  					beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue) 
  					{ 
  						console.log("Insuccess :");
  					    unitNumberBtn.setEnabled(true);
  						onChangeUnitNumber();
  						onChangeHistory();
  						ServerResponse.setText(unitDatavalue);
  					}
        	  	});

            	  unitNumberBtn.setEnabled(true);
            	  newBoxBtn.setEnabled(true);
            	  removeBtn.setEnabled(true);
            	  removeUnitBtn.setEnabled(true);
            	  closeBtn.setEnabled(true);
            	  openBtn.setEnabled(true);
            	  addBtn.setEnabled(true);
            	  console.log("In creatingNewBox() end");
             }
             // this function is use to call change event if unit no is changed.
             function onChangeUnitNumber() {
            	
            	console.log("In onChangeUnitNumber start");
            	ServerResponse.setText("");
            	var unitNumber=unitNumberTF.getValue();
				var conModel = new sap.ui.model.json.JSONModel();
                
                var viewData = {};
		    	viewData.EntityName = "BoxContents";
		    	 viewData.TimeZone    = [{ColumnName :"BOX_CreationTime"}];
		    	 viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
		    	 
		    	 if(btnSearchClicked=="GetData"){
		    		 if((boxNumberTF.getValue()!=null && boxNumberTF.getValue() != '') && (unitNumber  == null || unitNumber == '')){
		 		    	 viewData.Match      = {BoxNumber :{BoxNumber : boxNumberTF.getValue()}};
		    		 }else if(unitNumber!=null && unitNumber != '' && boxNumberTF.getValue()!=null && boxNumberTF.getValue() != ''){
	 		    		 viewData.Match      = {BoxNumber :{BoxNumber : boxNumberTF.getValue()},UnitKey:{UnitNumber:unitNumber}};
			    	 }
		    	 }
		    	 
	  		     viewData.OrderBy = [ {ColumnName : "BoxNumber.BoxNumber", Desc : true} ];
		    	viewData.Projection = {BoxNumber:{BoxNumber:true,CreationUser:true,CreationTime:true,CloseUser:true,CloseTime:true,ReOpenUser:true,ReOpenTime:true,Status:true},
		    							UnitKey:{UnitNumber:true},AddUser:true,AddTime:true,RemovalUser:true,RemovalTime:true};
           		$.ajax({
   					type : "POST",
   					url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
       				contentType : "application/json",
       				data : JSON.stringify(viewData),dataType : "json",
					beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue) 
					{
						console.log("In success");
						if(unitDatavalue!=null && unitDatavalue.length > 0){
							console.log("In success unitDatavalue not null and length >0");
							var conModel = new sap.ui.model.json.JSONModel();
			                conModel.setData({rows : unitDatavalue,consumedCols : consumedCols});
			                unitStatusDataTable.setModel(conModel);
			                unitStatusDataTable.bindAggregation(
											"columns",
											"/consumedCols/cols",
											function(sId,oContext) {
												var textTV = new sap.ui.commons.TextView();
												var bindString = oContext.getProperty("BindingAttribute");
												var bindwidth = oContext.getProperty("width");
												return new sap.ui.table.Column(sId,
														{	label : "{ColumnName}",template : textTV.bindText(bindString),width:bindwidth,
															sortProperty : bindString,filterProperty : bindString
														});
											});
							unitStatusDataTable.bindRows("/rows");
							unitNumberBtn.setEnabled(true);
						}else{
							ServerResponse.setText("Please Select Valid Operation.");
							unitNumberBtn.setEnabled(true);
						}
					},error : function(response) {
						console.log("Request Failed==>",response);
						if (response.responseText.indexOf('<html>') == -1)
							ServerResponse.setText(JSON.stringify(response.responseText));
						else
							ServerResponse.setText("Invalid Service Name");
					
                    }
				
				});
           		
           		console.log("In onChangeUnitNumber end");

             }   

             function onChangeHistory() {
            	 console.log("In onChangeHistory start");
             	 ServerResponse.setText("");
             	var unitNumber=unitNumberTF.getValue();
 				var conModel = new sap.ui.model.json.JSONModel();
                 
                 boxHistoryTable.destroyNoData();
                 boxHistoryTable.clearSelection();
                 
                 var viewData = {};
 		    	viewData.EntityName = "BoxHistory";
 		    	
 		    	if(btnSearchClicked =='GetData'){
 		    		 if((boxNumberTF.getValue()!=null && boxNumberTF.getValue() != '') && (unitNumber  == null || unitNumber == '')){
 		 		    	 viewData.Match      = {BoxNumber :{BoxNumber : boxNumberTF.getValue()}};
 		    		 }else if(unitNumber!=null && unitNumber != '' && boxNumberTF.getValue()!=null && boxNumberTF.getValue() != ''){
 	 		    		 viewData.Match      = {BoxNumber :{BoxNumber : boxNumberTF.getValue()},BoxContentTrackingNumber:unitNumber};
 			    	 }

 		    	}
   		    	viewData.OrderBy = [ {
  		    		ColumnName : "BoxNumber.BoxNumber",
  		    		Desc : true
  		    	} ];
	    	viewData.Projection = {BoxNumber:{BoxNumber:true},ActionUser:true,Action:true,ActionDate:true,BoxContentTrackingNumber:true};
            		$.ajax({
    					type : "POST",
    					url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
        				contentType : "application/json",
        				data : JSON.stringify(viewData),dataType : "json",
 					beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue) 
 					{
 						console.log("In onChangeHistory success");
 						if(unitDatavalue!=null && unitDatavalue.length > 0){
 							console.log("In success - unitDatavalue!=null && unitDatavalue.length > 0");
 							
 							var conModel = new sap.ui.model.json.JSONModel();
 			                conModel.setData({rows : unitDatavalue,consumedCols1 : consumedCols1});
 							
 							// box Content table -- start
 							boxHistoryTable.setModel(conModel);
 							boxHistoryTable.bindAggregation(
 											"columns",
 											"/consumedCols1/cols1",
 											function(sId,oContext) {
 												var textTV = new sap.ui.commons.TextView();
 												var bindString = oContext.getProperty("BindingAttribute");
 												var bindwidth = oContext.getProperty("width");
 												return new sap.ui.table.Column(sId,
 														{	label : "{ColumnName}",template : textTV.bindText(bindString),width:bindwidth,
 															sortProperty : bindString,filterProperty : bindString
 														});
 											});
 							boxHistoryTable.bindRows("/rows");
 							
 							//box Content table -- end
 							unitNumberBtn.setEnabled(true);
 						}else{
 							ServerResponse.setText("Please Select Valid Operation.");
 							unitNumberBtn.setEnabled(true);
 						}
					},error : function(response) {
 						console.log("Request Failed==>",response);
 						if (response.responseText.indexOf('<html>') == -1)
 							ServerResponse.setText(JSON.stringify(response.responseText));
 						else
 							ServerResponse.setText("Invalid Service Name");
 					
                     }
 				
 				});
            		console.log("In onChangeHistory end");
              }   

             
         // All Funtions -- End    
             layoutUnit1.createRow(boxNumberLabel,boxNumberTF,unitNumberBtn,openBtn,closeBtn);
        
             layoutUnit1.createRow(unitNumberLabel,unitNumberTF,newBoxBtn,addBtn,removeBtn,removeUnitBtn);
        
        
		serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		serverResponseMLC.setColSpan(6);
		serverResponseMLC.addContent(ServerResponse);
		
		BoxHistoryCell = new sap.ui.commons.layout.MatrixLayoutCell();
		BoxHistoryCell.setColSpan(6);
		
		
		layoutunitCell.addContent(layoutUnit1);
		
		serverResponseMLC.addContent(unitStatusDataTable);
		
		// Box History Table -- Start
		BoxHistoryCell.addContent(boxHistoryTable);
		
		layoutUnit.createRow(layoutunitCell);
		layoutUnit.createRow(serverResponseMLC);
		layoutUnit.createRow(BoxHistoryCell);
		// Box History Table -- end
		
		return layoutUnit;
	}
});