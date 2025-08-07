sap.ui.controller("app.view.manufacturingOrder", {

	searchHistory: function(){
		//var orderNumberTV = new sap.ui.commons.TextView().bindProperty("text", "workorderhistoryModel>/OrderNumber");
		//var plannedCompletionDateTV = new sap.ui.commons.TextView().bindProperty("text","workorderhistoryModel>/PlannedCompletionDate");
		var deliveryDate = sap.ui.getCore().byId("manfDeliveryDate");
		var manfplannedDate = sap.ui.getCore().byId("plannedDate");
		//var workOrderModel = new sap.ui.model.json.JSONModel();plannedDate
		var manfTable = sap.ui.getCore().byId("manfTable");
		var manfTemplate = new sap.m.ColumnListItem({
			//type : "Navigation",
			unread : false,
			vAlign : "Middle",
			cells : [
			         new sap.m.Text({
			        	 text : "{UnitKey/UnitNumber}",
			        	 wrapping : false
			         }),
			         new sap.m.Text({
			        	 text: "{Status}",
			        	 wrapping : false
			         }),
			         new sap.m.Text({
			        	 text: "{QtyCreated}",
			        	 wrapping : false
			         }), 
			         new sap.m.Text({
			        	 text: "{CurrentOperationName}",
			        	 wrapping : false
			         })
			         ]
		});
		var manufacturingOrderTableModel = new sap.ui.model.json.JSONModel();
		var orderItemModel = new sap.ui.model.json.JSONModel();
		var orderModel = new sap.ui.model.json.JSONModel();
		var workOrderTF = sap.ui.getCore().byId("manfOrderSearch");
		selectedunitNumber = workOrderTF.getValue();
		console.log("selectedunitNumber-" + selectedunitNumber);
		var viewFilterData = {};

		viewFilterData.EntityName = "Orders";
		viewFilterData.Condition = [ {ColumnName : "OrderNumber",Value : selectedunitNumber
		} ];

		$
		.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

			contentType : "application/json",
			data : JSON.stringify(viewFilterData),
			dataType : "json",

			success : function(data) {
				if(data[0] != undefined){
				orderModel.setData({orderValues: data});

				sap.ui.getCore().setModel(orderModel,
						"orderModelData");
				var OrderKeyValue = data[0].OrderKey;
				console.log("OrderKey",OrderKeyValue);


				var viewFilterData = {};
				viewFilterData.Projection = {Status:true,CurrentOperationName:true,QtyCreated:true,UnitKey:{UnitNumber:true,OrderItemObj:{OrderItemNumber:true,OrderKey:{OrderNumber:true,ERPOrderNumber:true,PlannedCompletionDate:true,DeliveryDate:true,CustomerKey:{CustomerName:true}}}}};
				viewFilterData.EntityName = "RuntimeUnitStatus";
				viewFilterData.Match =  {UnitKey:{OrderItemObj:{OrderKey:{OrderKey: OrderKeyValue}} }};
				$.ajax({
					type : "POST",
					url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",

					contentType : "application/json",
					data : JSON.stringify(viewFilterData),
					dataType : "json",

					success : function(data) {
						console.log("data",data);


						orderItemModel.setData(data[0]);

						sap.ui.getCore().setModel(orderItemModel,
								"orderModel");

						manufacturingOrderTableModel.setData({manufacturingTableValues: data});
						manfTable.setModel(manufacturingOrderTableModel);
						manfTable.bindAggregation("items", { path: "/manufacturingTableValues", template : manfTemplate});


					}

				});
				
			}
				else{
					sap.m.MessageToast.show("Invalid order.");
				}
			},
			error : function(response) {
				console.log("Request Failed==>",response);
				if (response.responseText.indexOf('<html>') == -1)
					console.log(JSON.stringify(response.responseText));
				else
					console.log("Invalid Service Name");
			},

		});


		manfplannedDate.bindProperty("text","orderModel>/UnitKey/OrderItemObj/OrderKey/PlannedCompletionDate");
		deliveryDate.bindProperty("text","orderModel>/UnitKey/OrderItemObj/OrderKey/DeliveryDate");


	}
});



