sap.ui.jsview("com.atachi.base.shopfloor.LotContents", {
  getControllerName: function() {
    return "com.atachi.base.shopfloor.LotContents";
  },
  createContent: function(oController) {  
	  var consumedCols = {
				"cols" : [
				        {
				        	"ColumnName" : "UnitNumber",
							"BindingAttribute" : "UnitKey/UnitNumber"  ,
							"width": "130px"
				        },
						{
							"ColumnName" : "ChildLotNumber",
							"BindingAttribute" : "ChildLotNumber",
							"width": "140px"
									
						},{
							"ColumnName" : "ChildSequence",
							"BindingAttribute" : "ChildSequence",
							"width": "50px"									
						},						
						{
							"ColumnName" : "SplitLevel",
							"BindingAttribute" : "SplitLevel",
							"width": "50px"
						},
						{
							"ColumnName" : "MergedWithParent",
							"BindingAttribute" : "MergedWithParent",
							"width": "130px"
						},
						{
							"ColumnName" : "LotQuantity",
							"BindingAttribute" : "LotQuantity",
						    "width": "70px"
						},
						{
							"ColumnName" : "Ancestor",
							"BindingAttribute" : "Ancestor",
							"width": "130px"
						}
						,
						{
							"ColumnName" : "SplitAtOperation",
							"BindingAttribute" : "SplitAtOperation",
							"width": "130px"
						},
						{
							"ColumnName" : "MergedAtOperation",
							"BindingAttribute" : "MergedAtOperation",
							"width": "70px"
						},
						{
							"ColumnName" : "EqualSplit",
							"BindingAttribute" : "EqualSplit",
							"width": "70px"						
						},]
			};
			
    var lotsLayout = new sap.ui.commons.layout.MatrixLayout({layoutFixed: true,
      width: '1070px'});
	
	
	
    var equalSplitLabel	=null;
    var equalSplitCB	=null;
    var noOfChildLabel	=null;
    var noOfChildTF		=null;
    var plannedqtyLabel =null;
    var plannedqtyTF	=null;
	var remaingQtyLabel =null;
	var childQtyLabel	=null;
	var childQtyTF		=null;
	var splitQty		=null;
	var ServerResponse	=null;
	var lotsContentDataTable=null;
	var unitNumberTF     =null;
	var unitNumberLabel  =null;
	
	unitNumberLabel = new sap.ui.commons.Label({
		text : "Unit Number:"
	});
	 unitNumberTF  = new sap.ui.commons.SearchField({
			enableListSuggest : false,
			enableClear : true,
			startSuggestion : 0,
			search : function(oEvent) {

				var filterValue = oEvent.getParameter("query");
				if (filterValue != "") {
					clearallFields();
					onSearch(filterValue);
				} 

			},

			suggest : function(oEvent) {

				var filterValue = oEvent.getParameter("value");
				if (filterValue != "") {
					clearallFields();
					onSearch(filterValue);

				} 
			}
		});
	 function clearallFields()
	 {
		 lotsContentDataTable.destroyNoData();
		 lotsContentDataTable.clearSelection();
		 noOfChildTF.setValue("");
		 childQtyTF.setValue("");
		 noOfChildTF.setEditable(false);
		 childQtyTF.setEditable(true);
	 }
	 function onSearch(unitNumber){
		 ServerResponse.setText('');
		 var viewDataUnit = {};
		 if(unitNumber.split("_").length>1)
			 {
			     lotsvalueData(unitNumber);
			 }else{
				 viewDataUnit.EntityName = "RuntimeUnitStatus";
				 if(unitNumber!=null)
			     viewDataUnit.Match      = {UnitKey:{UnitNumber:unitNumber}};
		         viewDataUnit.Projection = {UnitKey:{OrderItemObj:{Quantity:true}}};
		         viewDataUnit.schemaName = schemaPackName;
		         viewDataUnit.cdsName = cdsName;
		         viewDataUnit.schemaName = schemaPackName;
		         viewDataUnit.cdsName = cdsName;
		      $.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
				contentType : "application/json",
				data : JSON.stringify(viewDataUnit),dataType : "json",
			beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalueUnit) 
			{   
				if(unitDatavalueUnit!=null&&unitDatavalueUnit!=''&&unitDatavalueUnit!=undefined){
			    plannedqtyTF.setValue(unitDatavalueUnit[0].UnitKey.OrderItemObj.Quantity);
		        lotsvalueData(unitNumber);
		        }
				else
					ServerResponse.setText("Unit Number Not Found");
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
	

	equalSplitLabel = new sap.ui.commons.Label({
		text : "Equal Split:"
	});
	equalSplitCB= new sap.ui.commons.CheckBox({
		tooltip : "Equal Split",
		change : function() 
		{
			if(this.getChecked())
			{
				noOfChildTF.setValue("");
				childQtyTF.setValue("");
				noOfChildTF.setEditable(true);
				childQtyTF.setEditable(false);
				
			}else
			{
				noOfChildTF.setValue("");
				childQtyTF.setValue("");
				noOfChildTF.setEditable(false);
				childQtyTF.setEditable(true);
			};
		}
	});
	
	
	 noOfChildLabel = new sap.ui.commons.Label({
		text : "No Of Children:"
	});
	 noOfChildTF = new sap.ui.commons.TextField({
		tooltip : "No Of Child",
		editable : false
	});
	
	plannedqtyLabel = new sap.ui.commons.Label({
		text : "Planned Qty:"
	});
	plannedqtyTF = new sap.ui.commons.TextField({
		tooltip : "Planned Qty",
		editable : false
	});
	
	remaingQtyLabel = new sap.ui.commons.Label({
		text : "Remaining Qty:"
	});
	remaingQtyTF = new sap.ui.commons.TextField({
		tooltip : "Remaining Qty",
		editable : false
	});
		  
	childQtyLabel = new sap.ui.commons.Label({
		text : "Child Qty:"
	});
	childQtyTF = new sap.ui.commons.TextField({
		tooltip : "Child Qty",
		editable : true
	});
	
	var childQtyLabel1 = new sap.ui.commons.Label();
	splitQty = new sap.ui.commons.Button({
		text : "Split",
		editable : true,
		press    :splitQuantity
	});	
	
	ServerResponse = new sap.ui.commons.TextView({
			design : sap.ui.commons.TextViewDesign.H5
	});
	
	
	lotsContentDataTable  = new sap.ui.table.DataTable({
		selectionMode : sap.ui.table.SelectionMode.Single,title: "Lot Contents",
	});
	lotsContentDataTable.setWidth("1069px");
	
	
	function lotsvalueData(unitNumber)
    {
		 var lotModel = new sap.ui.model.json.JSONModel();
		 lotsContentDataTable.destroyNoData();
		 lotsContentDataTable.clearSelection();
		  var viewData = {};
				 viewData.EntityName = "LotContents";
				 if(unitNumber!=null)
					 if(unitNumber.split("_").length>1)
						 viewData.Match      = {ChildLotNumber : unitNumber};
					 else
				         viewData.Match      = {UnitKey : {UnitNumber : unitNumber}};
				 viewData.Projection = {UnitKey:{UnitNumber:true},ChildLotNumber:true, ChildSequence:true,SplitLevel:true,MergedWithParent:true,LotQuantity:true,Ancestor:true,SplitAtOperation:true,
						 MergedAtOperation:true,EqualSplit:true};
				 viewData.schemaName = schemaPackName;
				 viewData.cdsName = cdsName;
		  		 $.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
				contentType : "application/json",
				data : JSON.stringify(viewData),dataType : "json",
				beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue) 
				{    
					console.log("unitDatavalue",unitDatavalue);
					if(unitNumber.split("_").length>1)
					     plannedqtyTF.setValue(unitDatavalue[0].LotQuantity);
					
					var remainingQty = plannedqtyTF.getValue();
					for(var i=0;i<unitDatavalue.length;i++)
						{
						      if(unitDatavalue[i].MergedWithParent=="FALSE")
						    remainingQty = parseFloat(remainingQty)-parseFloat(unitDatavalue[i].LotQuantity);
						}
					remaingQtyTF.setValue(remainingQty);
					lotModel.setData({rowvalue : unitDatavalue,consumedCols: consumedCols});
					lotsContentDataTable.setModel(lotModel);
					lotsContentDataTable.bindAggregation(
									"columns",
									"/consumedCols/cols",
									function(sId,oContext) {
										var textTV = new sap.ui.commons.TextView();
										var bindString = oContext.getProperty("BindingAttribute");
										var bindwidth = oContext.getProperty("width");
										return new sap.ui.table.Column(sId,
												{	
											        label : "{ColumnName}",template : textTV.bindText(bindString),width:bindwidth,
													sortProperty : bindString,filterProperty : bindString												
												});
									});
					lotsContentDataTable.bindRows("/rowvalue");
			},error : function(response) {
				console.log("Request Failed==>",response);
				if (response.responseText.indexOf('<html>') == -1)
					ServerResponse.setText(JSON.stringify(response.responseText));
				else
					ServerResponse.setText("Invalid Service Name");
			
           }
		
		});  		 

    }
	
	
	function inputField()
	{
		
		if(unitNumberTF.getValue()=='')
		{
			unitNumberTF.setValueState(sap.ui.core.ValueState.Error);
			mbox("ERROR","Unit Number",ValidationMessages.ATA_0016_EMPTY+"OR Zero");
		 	return false;
		}
		else if(equalSplitCB.getChecked())
		{
			if(noOfChildTF.getValue()==''||noOfChildTF.getValue()<=0){
				noOfChildTF.setValueState(sap.ui.core.ValueState.Error);
				mbox("ERROR","No Of Child",ValidationMessages.ATA_0016_EMPTY+"OR Zero");
				return false;
			}	
			else if(parseFloat(remaingQtyTF.getValue())<=0)	
			{				
				remaingQtyTF.setValueState(sap.ui.core.ValueState.Error);
				mbox("ERROR","Remaining Qty","Not Be a Less than are equal to Zero");
				return false;		
			}
			else	{
				noOfChildTF.setValueState(sap.ui.core.ValueState.Success);
				//noOfChildTF.setValueState(sap.ui.core.ValueState.Error);
			}			
				
		}
		else if(!equalSplitCB.getChecked())
		{
			if(childQtyTF.getValue()==''||parseFloat(childQtyTF.getValue())<=0){
			childQtyTF.setValueState(sap.ui.core.ValueState.Error);
			mbox("ERROR","Child Qty",ValidationMessages.ATA_0016_EMPTY);
			console.log("in1");
			return false;
			}
			else if(parseFloat(remaingQtyTF.getValue())<=0)	
			{				
				remaingQtyTF.setValueState(sap.ui.core.ValueState.Error);
				mbox("ERROR","Remaining Qty","Not Be a Less than are equal to Zero");
				return false;		
			}
			else if(parseFloat(remaingQtyTF.getValue())<=parseFloat(childQtyTF.getValue())){
				console.log("in");
				childQtyTF.setValueState(sap.ui.core.ValueState.Error);
				mbox("ERROR","Child Qty","Less than Remaining Qty");
				return false;				
			}
			else				
				childQtyTF.setValueState(sap.ui.core.ValueState.Success);				
			
		}
			
		
		
		return true;
	}
	 function splitQuantity()
	 {
		    if(inputField())
		    {    var viewData={};
		         var SplitLevel      =	unitNumberTF.getValue().split("_");
		    	 viewData.EntityName =  "RuntimeUnitStatus";
				 viewData.Match      = {UnitKey:{UnitNumber : unitNumberTF.getValue(),Status:"UNIT_STARTED"}};
				 viewData.Projection = {UnitKey:{UnitKey:true,UnitNumber:true,PartKey:{UOM:true,SpecificationName:{WorkFlowName:{WorkflowName:true}}}}};
				 viewData.schemaName = schemaPackName;
				 viewData.cdsName = cdsName;
		  		 $.ajax({
						type : "POST",
						url : "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
						contentType : "application/json",
						data : JSON.stringify(viewData),dataType : "json",
					beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue) 
					{            		
						if(unitDatavalue==null||unitDatavalue==''){
							ServerResponse.setText("Unit Not Yet Started with Current Operation");
						}else{
							if(unitDatavalue[0].UnitKey.PartKey.UOM!="EACH")
							{
							var lotsData = {};
                        	var createJSONData={};
							if(equalSplitCB.getChecked())
							{
								lotsData.equalSplit = true;
								lotsData.childQty   = noOfChildTF.getValue();
							}else
							{
								lotsData.equalSplit = false;
								lotsData.childQty   = childQtyTF.getValue();
							}
							lotsData.OperationName       		=  CONTEXT_OBJECT.OperationName;  
							lotsData.ContextId		       		=  CONTEXT_OBJECT.ContextId;
							lotsData.UnitKey            	    =  unitDatavalue[0].UnitKey.UnitKey;  
							lotsData.UnitNumber            	    =  unitDatavalue[0].UnitKey.UnitNumber;
							lotsData.PlannedQty            	    =  remaingQtyTF.getValue();
							lotsData.SplitLevel                 =  SplitLevel.length;
							lotsData.WorkflowName               =  unitDatavalue[0].UnitKey.PartKey.SpecificationName.WorkFlowName.WorkflowName;
							if(SplitLevel.length<3){
                        	createJSONData.JSONEntityData  		=  lotsData;
                        	createJSONData.schemaName = schemaPackName;
                        	createJSONData.cdsName = cdsName;
                     		$.ajax({
                     		type : "POST",
                     		url : "/"+schemaPackName+"/xsds/shopfloor/LotSplits.xsjs",
                     		contentType : "application/json",
                     		data : JSON.stringify(createJSONData),
                     		dataType : "json",
                     		beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) 
                     		{
                     			ServerResponse.setText(data);
                     			lotsvalueData(unitNumberTF.getValue());
                     			           					
                     		},
                     		error : function(response) 
                     		{
                     			console.log("Request Failed==>",response);
                     			if (response.responseText.indexOf('<html>') == -1)
                     				ServerResponse.setText(JSON.stringify(response.responseText));
                     			else
                     				ServerResponse.setText("Invalid Service Name");
                     		},
                     		});
							}
							else
								ServerResponse.setText("You Cannot Split More Than Two Child");
								}
							else
								ServerResponse.setText("Quantity not splitted with on UOM:"+unitDatavalue[0].PartKey.UOM);
						}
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
	 
	 
		
	lotsLayout.createRow(unitNumberLabel,unitNumberTF);
	lotsLayout.createRow(plannedqtyLabel,plannedqtyTF);
	lotsLayout.createRow(remaingQtyLabel,remaingQtyTF);
	lotsLayout.createRow(equalSplitLabel,equalSplitCB);
	lotsLayout.createRow(noOfChildLabel,noOfChildTF);
	lotsLayout.createRow(childQtyLabel,childQtyTF);
	lotsLayout.createRow(childQtyLabel1,splitQty);
	serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
	serverResponseMLC.setColSpan(6);
	serverResponseMLC.addContent(ServerResponse);
	lotsLayout.createRow(serverResponseMLC);
	var serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
	serverResponseDT.setColSpan(6);
    serverResponseDT.addContent(lotsContentDataTable);
    lotsLayout.createRow(serverResponseDT);
    return lotsLayout;
  }});