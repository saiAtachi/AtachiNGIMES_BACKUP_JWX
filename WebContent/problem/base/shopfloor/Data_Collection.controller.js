sap.ui.controller("problem.base.shopfloor.Data_Collection",
        {getUnits: function() {
          
        }/*,dataComments:function(){
            var oResult      = sap.ui.getCore().byId("commentResponse__Datacollection");                  
            var newcomments   = sap.ui.getCore().byId("newcommentId_Datacollection");
            var existComment    = sap.ui.getCore().byId("existingcomment_Datacollection");
            var newcommentssave  = newcomments.getValue().trim();
            var contextId        = CONTEXT_OBJECT.contextId;
            var unitNumber    = sap.ui.getCore().byId("dataCollectionCommentId").getValue();  
            var unitKey =0;
            var aUrl1         = 'com/atachi/base/core/services/unit.xsjs?';
            
           
            $.get(capaService
                            + "/getUnitKeyByUnitNumber(unitNumber='"
                            + unitNumber + "')",
                    function(data) {
            	

			var viewData = {};
			viewData.EntityName = "RuntimeUnitStatus";
			viewData.Condition =  [{ColumnName : "UnitKey.UnitNumber",Value :unitNumber}];
			viewData.Projection = {UnitKey:{UnitKey:true}};
			


			$
					.ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

						contentType : "application/json",
						data : JSON.stringify(viewData),
						dataType : "json",

						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
            
            	
                  unitKey=data[0].UnitKey;             
                         aUrl1 = addURLParams(aUrl1, 'cmd', 'comments');
                         aUrl1 = addURLParams(aUrl1, 'unitKey', unitKey);
                         aUrl1 = addURLParams(aUrl1, 'comments',newcommentssave);
                         aUrl1 = addURLParams(aUrl1, 'contextId',contextId);
                         aUrl1 = addURLParams(aUrl1, 'CollectedAt',"Data Collection");
                         $.ajax({url: aUrl1, method: 'GET',
                             success: function(myTxt) {
                               if (myTxt == undefined) {                                       
                                 oResult.setText('undefined value from server');
                               } else {
                                   var enteredcomment    = existComment.getValue();
                                   var append=sessionUserId.toString()+":  "+newcommentssave+"    [creationtime:"+myTxt+"]"+"\n";
                                   existComment.setValue(append+"\n"+enteredcomment);
                                   newcomments.setValue("");
                                   oResult.setText("Comments Sucessfully Saved");
                                  
                                   
                                 }
                             }, error: function(jqXHR, textStatus, errorThrown) {
                               if (jqXHR.responseText == undefined) {
                                 oResult.setText('undefined value from server');
                               } else {
                                 oResult.setText(jqXHR.responseText);
                               }
                             }});
             
                    
						},error : function(response) {
							console.log(
									"Request Failed==>",
									response);
							if (response.responseText
									.indexOf('<html>') == -1)
								ServerResponse
										.setText(JSON
												.stringify(response.responseText));
							else
								ServerResponse
										.setText("Invalid Service Name");
						}  });
			},error : function(response) {
							console.log(
									"Request Failed==>",
									response);
							if (response.responseText
									.indexOf('<html>') == -1)
								ServerResponse
										.setText(JSON
												.stringify(response.responseText));
							else
								ServerResponse
										.setText("Invalid Service Name");
						}

*/        
        });

