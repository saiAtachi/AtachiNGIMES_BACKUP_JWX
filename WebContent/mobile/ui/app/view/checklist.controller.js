sap.ui.controller("app.view.checklist", {


});

function checkListComments(){
var unitNumberTF = sap.ui.getCore().byId("checklistUnitSearch");
  var existComment    = sap.ui.getCore().byId("existingComments");
  
  if(unitNumberTF.getValue()!=null && unitNumberTF.getValue().trim()!="")
  {
    existComment.setValue("");
    commentsDialog.open();
    getCheckListComments();
  }else{
    alert("Please Enter the Unit Number");
  }

 

}


function clearList(){
  
  //alert("");
  checkListArray = [];
  for (var index = 0; index < checkBoxListArray.length; index++) {
    if(checkBoxListArray[index].getSelected())
    {
      checkBoxListArray[index].setSelected(false);
      checkBoxListArray[index].fireSelect();
    }
  }
  console.log("All the check boxes unchecked.");



}

function saveList(){

  //alert("");
  console.log('checkListArray12--',checkListArray);

	
  if(checkListArray.length>0)
	  {
  var unitData = {};
  unitData.EntityName = "Unit";
    unitData.Condition = [{ColumnName : "UnitNumber",Value :unitNumberTF.getValue()}];
    unitData.Projection = {UnitKey:true};            			  
    $.ajax({
	type : "POST",
	url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",contentType : "application/json",
	data : JSON.stringify(unitData),dataType : "json",
	success : function(unitDatavalue) 
	{
		
		for (var index = 0; index < checkListArray.length; index++)
		{
			console.log('save button clicked');
			var data = {};
			var createJSONData={};
			data.CheckListName      = checkListItemNameCombo.getSelectedItem().getText();
			data.CheckListItemName  = checkListArray[index].KeyValue;
			data.CheckListItemValue = checkListArray[index].Value.toString();
			var oJSONEntityData 	= {SubEntity:"Context", Key:{ContextId:CONTEXT_OBJECT.ContextId}};
			data.ContextId          = oJSONEntityData;
			data.UnitKey            = unitDatavalue[0].UnitKey;/* unitNumberTF.getValue();*/
			data.UserId             = sessionUserId;
			createJSONData.EntityName = "CheckListData";
			createJSONData.KeyData = {
					CheckListName : checkListItemNameCombo.getSelectedItem().getText()
					,UnitKey:unitDatavalue[0].UnitKey
					,CheckListItemName:checkListArray[index].KeyValue
				};
			createJSONData.JSONEntityData  =   data;
			$.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/designer/AddOrUpdateService.xsjs",
			contentType : "application/json",
			data : JSON.stringify(createJSONData),
			dataType : "json",
			success : function(response) 
			{
                     
				    console.log("Check List Saved Successfully");
				    sap.m.MessageToast.show("Check List Saved Successfully");
			},
			error : function(response) 
			{
				console.log("Request Failed==>",response);
				if (response.responseText.indexOf('<html>') == -1)
					console.log(JSON.stringify(response.responseText));
				else
					{
					console.log("Invalid Service Name");
					}
			},
  });
}
}});
}
  else
	  sap.m.MessageToast.show("please check or uncheck");
showChecks.removeAllItems();
showChecks.addItem(checklistUnitLabel);
showChecks.addItem(checklistUnitNumber);
showChecks.addItem(checklistOrderLabel);
showChecks.addItem(checklistOrderNumber);
showChecks.addItem(checklistOrderItemLabel);
showChecks.addItem(checklistOrderItemNumber);
showChecks.addItem(selectChecklistLabel);
showChecks.addItem(selectChecklistInput);
showChecks.addItem(checkGo);
showChecks.addItem(btnComments);

  


}

function checklistItemChange(){
  /*checkListItemNameCombo.attachChange(function() {*/
 
    showChecks = sap.ui.getCore().byId("checkShow");
    
    checkListArray = [];
    checkBoxListArray = [];
    

    
 
     if(checklistUnitNumber.getValue()!=""){
    	    var unitNumber = unitNumberTF.getValue();
    	// unitNumberTF.setValueState(sap.ui.core.ValueState.None);
    	 var checkListName = checkListItemNameCombo.getSelectedItem().getText();
    	   console.log('checkListName--' + checkListName+ ",unitNumber=" + unitNumber);
      var unitData = {};
      unitData.EntityName = "Unit";
        unitData.Condition = [{ColumnName : "UnitNumber",Value :unitNumber}];
        unitData.Projection = {UnitKey:true};            			  
        $.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",contentType : "application/json",
		data : JSON.stringify(unitData),dataType : "json",
		success : function(unitDatavalue) 
		{
      //var UnitKey =unitDatavalue[0].UnitKey;
      console.log('checkListName--' + checkListName+ ",unitNumber=" + unitNumber);
      var viewData = {};
	  viewData.EntityName = "CheckListItems";
	  viewData.Condition = [{ColumnName : "CheckListName",Value :checkListName}];
	  viewData.Projection = {CheckListItemName:true};
		$.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
			contentType : "application/json",
			data : JSON.stringify(viewData),
			dataType : "json",
			success : function(data) {
                      var checkListItemsList = data;
                      console.log('checkListItemsList-',checkListItemsList);
                      var viewData = {};
                	  viewData.EntityName = "CheckListData";
                	  viewData.Condition  = [{ColumnName : "CheckListName",Value :checkListName},{ColumnName : "UnitKey",Value :unitDatavalue[0].UnitKey}];
                	  viewData.Projection = {CheckListItemName:true,CheckListItemValue:true};
                		$.ajax({
        					type : "POST",
        					url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

        					contentType : "application/json",
        					data : JSON.stringify(viewData),
        					dataType : "json",

        					success : function(data) {
                      
                                        var checkListDataList = data;
                                        console.log('checkListDataList-',checkListDataList);
                                        showChecks.removeAllItems();
                                        if (checkListItemsList != null) {
                                          var flag = false;
                                          for (var index = 0; index < checkListItemsList.length; index++) {
                                            flag = false;
                                            if (checkListDataList != null) {
                                              for (var indexInner = 0; indexInner < checkListDataList.length; indexInner++) {
                                                if (checkListItemsList[index].CheckListItemName == checkListDataList[indexInner].CheckListItemName) 
                                                {
                                                  var checkBox = new sap.m.CheckBox(
                                                          {
                                                            text: checkListDataList[indexInner].CheckListItemName,
                                                            selected: stringToBoolean(checkListDataList[indexInner].CheckListItemValue),
                                                            select: CheckboxClick,
                                                            width:'250px'}).addStyleClass("sapMLabel");
                                                  showChecks.addItem(checkBox);
                                                  checkBoxListArray[checkBoxListArray.length] = checkBox;
                                                  flag = true;
                                                }

                                              }
                                            }
                                            if (!flag) {
                                              var checkBox = new sap.m.CheckBox(
                                                      {
                                                        text: checkListItemsList[index].CheckListItemName,
                                                        select: CheckboxClick,
                                                        width:'250px'}).addStyleClass("sapMLabel");
                                              showChecks.addItem(checkBox);
                                              checkBoxListArray[checkBoxListArray.length] = checkBox;
                                            }
                                          }

                                        }
                                        showChecks.addItem(saveChecklist);
                                        showChecks.addItem(clearChecklist);
                                      },error : function(response) {
              							console.log("Request Failed==>",response);
            							if (response.responseText.indexOf('<html>') == -1)
            								console.log(JSON.stringify(response.responseText));
            							else
            								console.log("Invalid Service Name");
            						}

                    });

  },error : function(response) {
		console.log(
			"Request Failed==>",
			response);
	if (response.responseText
			.indexOf('<html>') == -1)
		console.log(JSON
						.stringify(response.responseText));
	else
		console.log("Invalid Service Name");
}
		});
		
		
  }});
    
     }else{
    	 //	unitNumberTF.setValueState(sap.ui.core.ValueState.Error);
    		sap.m.MessageToast.show("Please enter Unit Number !");
     }

}

function stringToBoolean(string)
{
	switch(string.toLowerCase())
	{
		case "true": case "yes": case "1": return true;
		case "false": case "no": case "0": case null: return false;
		default: return Boolean(string);
	}
}
//var checkListItemNameCombo = sap.ui.getCore().byId("selectChecklist");
saveChecklist = new sap.m.Button("saveList",{text:"Save", press: saveList,
	type: sap.m.ButtonType.Emphasized
}).addStyleClass("buttonStyle");
clearChecklist = new sap.m.Button({text:"Clear", press: clearList}).addStyleClass("buttonStyle");
checkListComboTemplate = new sap.ui.core.ListItem(
        {text: "{singleCheckListComboModel>CheckListName}"});

entityListTemplate = new sap.ui.core.ListItem(
        {text: "{attriTypeComboModel>CheckListItemName}"});

function CheckboxClick(event) {
  var data = {};
  var attrName = event.getSource().getText();
  var value = event.getSource().getSelected();
  data.KeyValue = attrName;
  data.Value = value;
  checkListArray[checkListArray.length] = data;
  console.log('checkListArray--', checkListArray);
}
  
//Comments Dialog
commentsDialog = new sap.m.Dialog("commentDialog", {
  title: "Enter Your Comments",
  content: [vbox = new sap.m.FlexBox({
    items: [
        
        existingCommentInput = new sap.m.TextArea("existingComments", {wrap:'Hard',width:"260px"}),
        newCommentInput = new sap.m.TextArea("newComments", {wrap:'Hard',placeholder: "Enter Comments...",width:"260px"}),
        saveCommentsButton = new sap.m.Button({text: 'Save', width: '100px',press:saveComments}).addStyleClass("buttonStyle")

    ],
    direction:"Column",
    justifyContent: sap.m.FlexJustifyContent.SpaceAround,
    alignItems: sap.m.FlexAlignItems.Center,
    fitContainer: true

  })

  ], beginButton: new sap.m.Button({text: "Close", press: function() {
    commentsDialog.close();
  }})});

 function searchChecklist() {
  var checkListModel = new sap.ui.model.json.JSONModel();
  unitNumberTF = sap.ui.getCore().byId("checklistUnitSearch");
  var orderNumberTV = sap.ui.getCore().byId("checklistOrderNumber");
  var orderItemNumberTV = sap.ui.getCore().byId("checklistOrderItemNumber");
  checkListItemNameCombo = sap.ui.getCore().byId("selectChecklist");
  
  
  var unitData = {};
  unitData.EntityName = "Unit";
  unitData.Condition = [{ColumnName : "UnitNumber",Value :unitNumberTF.getValue()}];
  unitData.Projection = {UnitKey:true};            			  
  $.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",contentType : "application/json",
		data : JSON.stringify(unitData),dataType : "json",
		success : function(unitDatavalue) 
		{
			if(unitDatavalue.length>0)
				{
      var viewData = {};
	  viewData.EntityName = "UnitHistory";
	  viewData.Condition = [{ColumnName : "UnitKey.UnitKey",Value :unitDatavalue[0].UnitKey}];
	  viewData.Projection= {UnitKey:{UnitNumber:true,UnitKey:true,OrderItemObj:{OrderItemNumber:true,OrderKey:{OrderNumber:true}}}};
	  $.ajax({type : "POST",url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
		contentType : "application/json",data : JSON.stringify(viewData),dataType : "json",
		success : function(data) {
			if (data!= null&& data.length > 0) {
				console.log("Check",data[0]);
				orderNumberTV.bindProperty("text", "checkListModel>/UnitKey/OrderItemObj/OrderKey/OrderNumber");
	              orderItemNumberTV.bindProperty("text", "checkListModel>/UnitKey/OrderItemObj/OrderItemNumber");
				
                    checkListModel.setData(data[0]);
                    sap.ui.getCore().setModel(checkListModel,"checkListModel");
                    checkListItemNameCombo.removeAllItems();
                    singleCheckListComboModel = new sap.ui.model.json.JSONModel();
		
                    var viewConfigurationData = {};
                    viewConfigurationData.EntityName = "ConfigurationValues";
                    viewConfigurationData.Condition = [{ColumnName : "ConfigurationName",Value :CONFIGURATION_NAME},
                                                       {ColumnName : "ConfigurationAttribute.AttributeName",Value :"CheckList"},
                                                       {ColumnName : "EntityName",Value :SHOPFLOOR_OPERATION_NAME}];
                    viewConfigurationData.Projection = {AttributeValues: true};
              		$.ajax({
      					type : "POST",
      					url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",                                      					contentType : "application/json",
      					data : JSON.stringify(viewConfigurationData),
      					dataType : "json",
      					success : function(dataresponse) {
      						          var results = dataresponse;
                                      if (results != null&& results.length > 0) 
                                      {
                                        for (var index = 0; index < results.length; index++)
                                        {
                                              var checkListString = results[index].AttributeValues;
                                              var checklistArray = checkListString.split(";");
                                          	  console.log("checklistArray..",checklistArray);
                                              for (var indexInner = 0; indexInner < checklistArray.length; indexInner++) {
                                                if(checklistArray[indexInner])
                                                   checkListItemNameCombo.addItem(new sap.ui.core.ListItem({text: checklistArray[indexInner]}));

                                              }
                                        }
                                      }
                                      console.log("checkListModel",checkListModel);
                                      console.log("singleCheckListComboModel",singleCheckListComboModel);
                                     checkListItemNameCombo.fireChange();
                                   
      					},error : function(response) {
  							console.log("Request Failed==>",response);
							if (response.responseText.indexOf('<html>') == -1)
								alert(JSON.stringify(response.responseText));
							else
								alert("Invalid Service Name");
						}

        });

}},error : function(response) {
console.log("Request Failed==>",response);
if (response.responseText.indexOf('<html>') == -1)
alert(JSON.stringify(response.responseText));
else
alert("Invalid Service Name");
}
});
 	
		}
			else
				sap.m.MessageToast.show("Invalid Unit Number");
	}
  ,error : function(response) {console.log("Request Failed==>",response);
	if (response.responseText.indexOf('<html>') == -1)
		alert(JSON.stringify(response.responseText));
	else
		alert("Invalid Service Name");
}
  });
  
}
function inputfieldvalidation(){
	if(unitNumberTF.getValue() == ""){
		//unitNumberTF.setValueState(sap.ui.core.ValueState.Error);
		sap.m.MessageToast.show("Please enter Unit Number !");
		return false;
	}
	//unitNumberTF.setValueState(sap.ui.core.ValueState.None);
	return true;
}
function getCheckListComments(){
  
  //var existComment    = sap.ui.getCore().byId("existingcommentId_CheckList");   
  var unitNumber        = unitNumberTF.getValue();  
  if( inputfieldvalidation()){
  var unitKey ;
  var viewData = {};
	viewData.EntityName = "RuntimeUnitStatus";
	viewData.Match      = {UnitKey : {UnitNumber : unitNumber}};
	 viewData.Projection = {UnitKey: {UnitKey:true}};
	 $
		.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",

		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",

		success : function(data) {

	
     unitKey=data[0].UnitKey.UnitKey;
     console.log("unitkey",unitKey);
     existingCommentInput.setValue("");
     existingCommentInput.setEditable(false);
     var viewData1 = {};//,ContextId:{ContextId:true,EmployeeName:true}
	  	viewData1.EntityName = "Comments";
	  	viewData1.Condition = [{ColumnName : "UnitKey.UnitKey",Value :unitKey},{ColumnName : "CollectedAt",Value :'CheckList'}];
	  	viewData1.Projection ={Comment:true,CreationTime:true,ContextObj:{EmployeeName:true}};
		$.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
			contentType : "application/json",
			data : JSON.stringify(viewData1),
			dataType : "json",
			success : function(finalvalue) {
				console.log("sample",finalvalue.length);
             for(var i = 0; i<finalvalue.length; i++)
             {
         	 console.log("finalvalue",finalvalue);
              var enteredcomment    = existingCommentInput.getValue();
              var datevalue=finalvalue[i].CreationTime;
              //var splittedValue= datevalue.split("(")[1].split(")")[0];
              var splittedValue= datevalue.split("T")[0];
              var creationDate =new Date(splittedValue);
              console.log(creationDate);
              var append=finalvalue[i].ContextObj.EmployeeName+":  "+finalvalue[i].Comment+"   [creationtime:"+creationDate.toDateString()+"]"+"\n";
              existingCommentInput.setValue(append+"\n"+enteredcomment);
              }
         },error : function(response) {
				console.log("Request Failed==>",response);
				if (response.responseText.indexOf('<html>') == -1)
					console.log(JSON.stringify(response.responseText));
				else
					console.log("Invalid Service Name");
			},    
		});

},error : function(response) {
	console.log("Request Failed==>",response);
	if (response.responseText.indexOf('<html>') == -1)
		console.log(JSON.stringify(response.responseText));
	else
		console.log("Invalid Service Name");

}, });
	 
}
}

function saveComments(){
  var newcomments   = sap.ui.getCore().byId("newComments");
  var existComment    = sap.ui.getCore().byId("existingComments");
  var newcommentssave  = newcomments.getValue().trim();
  var contextId   = CONTEXT_OBJECT.ContextId;
  var unitNumber    = sap.ui.getCore().byId("checklistUnitSearch").getValue();  
  //var unitKey =0;
  
  var viewData = {};
		viewData.EntityName = "RuntimeUnitStatus";
		viewData.Match      = {UnitKey : {UnitNumber : unitNumber}};
	    //viewData.Condition = [{ColumnName : "UnitKey.UnitKey",Value :data[0].UnitKey}];
	    viewData.Projection = {UnitStatusKey: true,UnitKey:{UnitKey:true}};
		$
		.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
			contentType : "application/json",
			data : JSON.stringify(viewData),
			dataType : "json",
			success : function(runtimeUnit) {
			if(newcommentssave != '' && newcommentssave != null){
			var commentsData = {};
			var createJSONData={};
			commentsData.UnitKey           = runtimeUnit[0].UnitKey.UnitKey;
			commentsData.Comment 		   = newcommentssave;
			commentsData.ContextObj        = contextId;
			commentsData.ContextSpecific   = "true";
			commentsData.CollectedAt       = "CheckList";/* unitNumberTF.getValue();*/
			createJSONData.JSONEntityData  = commentsData;
			$.ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/shopfloor/CreateComments.xsjs",
				contentType : "application/json",
				data : JSON.stringify(createJSONData),
				dataType : "json",
				success : function(data) 
				{
					
					var enteredcomment  = existComment.getValue();
					var append=sessionUserId.toString()+":  "+newcommentssave+"    [creationtime:"+data+"]"+"\n";
					existComment.setValue(append+"\n"+enteredcomment);
					sap.m.MessageToast.show("Comments Sucessfully Saved");
					//commentsDialog.close();
                 newcomments.setValue("");              
				
				},
				error : function(response) 
				{
					console.log("Request Failed==>",response);
					if (response.responseText.indexOf('<html>') == -1)
						console.log(JSON.stringify(response.responseText));
					else
						console.log("Invalid Service Name");
				},
	  });
			
			}
			else{
				sap.m.MessageToast.show('Invalid Input.');
			}
		},   error : function(response) 
		{
			console.log("Request Failed==>",response);
			if (response.responseText.indexOf('<html>') == -1)
				console.log(JSON.stringify(response.responseText));
			else
				console.log("Invalid Service Name");
		},       
		});
 
  
}

function getControls() {
  var vbox = new sap.m.FlexBox("checkShow",{
          items: [
                  checklistUnitLabel = new sap.m.Text({text:"Unit Number:"}).addStyleClass("label1"),
                  checklistUnitNumber = new sap.m.SearchField("checklistUnitSearch",{width:'250px',placeholder:"Enter Unit Number",
                    liveChange:searchChecklist
                  }),
                  checklistOrderLabel = new sap.m.Text({text:"Order Number :"}).addStyleClass("label1"),
                  checklistOrderNumber = new sap.m.Text("checklistOrderNumber").addStyleClass("label2"),
                  checklistOrderItemLabel = new sap.m.Text({text:"Order Item Number :"}).addStyleClass("label1"),
                  checklistOrderItemNumber = new sap.m.Text("checklistOrderItemNumber").addStyleClass("label2"),
                  selectChecklistLabel = new sap.m.Text({text:"Select CheckList :"}).addStyleClass("label1"),
                  selectChecklistInput = new sap.m.Select("selectChecklist",{width:'250px'}),
                  checkGo = new sap.m.Button({text: 'GO', 
                      type: sap.m.ButtonType.Accept,
                      press: checklistItemChange
                    }).addStyleClass("buttonStyle"),
                  btnComments = new sap.m.Button({text: 'Comments', 
                    type: sap.m.ButtonType.Emphasized,
                    press: checkListComments
                  }).addStyleClass("buttonStyle")
       
          ],
          direction:"Column",
          justifyContent: sap.m.FlexJustifyContent.SpaceAround,
          alignItems: sap.m.FlexAlignItems.Center,
          fitContainer: true
  });
  
  return vbox;
  
}

