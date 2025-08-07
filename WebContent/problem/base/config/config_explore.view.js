sap.ui.jsview("problem.base.config.config_explore", {
	getControllerName : function() {
		return "problem.base.config.config_explore";
	},
	
	
	
	createContent : function(oController) {

	/*	
	var trxModel = new sap.ui.model.json.JSONModel();
	var operationsModel = new sap.ui.model.json.JSONModel();
	var operationsDataTable = new sap.ui.table.DataTable({
		// width: "50%",
		visibleRowCount : 5,
		selectionMode : sap.ui.table.SelectionMode.Single,
		editable : false
	});

	
	var operationsMapCols=null;
	var modelTrxCols=null;
	var oSearch = null;




		oSearch = new sap.ui.commons.SearchField({
			enableListSuggest : false,
			enableClear : true,
			startSuggestion : 0,
			search : function(oEvent) {

				var filterValue = oEvent.getParameter("query");
				if (filterValue != "") {
					loadAppUserDataFilter(filterValue);

				} else {
					loadAppUserData();
				}

			},

			suggest : function(oEvent) {

				var filterValue = oEvent.getParameter("value");
				if (filterValue != "") {
					loadAppUserDataFilter(filterValue);

				} else {
					loadAppUserData();
				}
			}
		});

		$.get(capaService + "/AttributeMapView(objectTypeParam='ModelTransaction')", function(data) {
			modelTrxCols=data;
			for(var index=0;modelTrxCols.d.results.length>index;index++)
			{
				if(modelTrxCols.d.results[index].UserAttribute == null || modelTrxCols.d.results[index].UserAttribute == "")
				{
					modelTrxCols.d.results[index].UserAttribute=modelTrxCols.d.results[index].ApplicationAttribute;
					
				}
			}
			trxData={};
			trxModel.setData({trxRows:trxData,trxCols:modelTrxCols});
			
			trxTable.setModel(trxModel);
			trxTable.bindAggregation("columns", "/trxCols/d/results",
					function(sId, oContext) {
						var textTF = new sap.ui.commons.TextField();
						
						textTF.setEditable(oContext.getProperty("ColumnEditType"));
						
						return new sap.ui.table.Column(sId, {
							label : "{UserAttribute}",
							template : textTF.bindValue(oContext
									.getProperty("ApplicationAttribute")),
							

						});
					});
			trxTable.bindRows("/trxRows/d/results");
		}, "json");
		

		operationsDataTable.attachRowSelect(function(event) {
			var selectedRow = event.getParameter("rowContext");
			console.log('selectedRow-'+selectedRow);
			var operationsKeyParam = operationsModel.getProperty("OperationsName", selectedRow);
			console.log('operationsKeyParam-'+operationsKeyParam);
			
			
			
			$.get(capaService + "/ModelTransactionView(entityKeyParam='" + operationsKeyParam
					+ "')", function(trxData) {
				
				trxModel.setData({trxRows:trxData,trxCols:modelTrxCols});
				console.log('trxModel-'+trxModel.getJSON());
				trxTable.setModel(trxModel);
				trxTable.bindRows("/trxRows/d/results");
				
			}, "json");
		

			

		});
		
		
		
		$.get(capaService + "/AttributeMapView(objectTypeParam='Operations')", function(data) {
			operationsMapCols=data;
			for(var index=0;operationsMapCols.d.results.length>index;index++)
			{
				if(operationsMapCols.d.results[index].UserAttribute == null || operationsMapCols.d.results[index].UserAttribute == "")
				{
					operationsMapCols.d.results[index].UserAttribute=operationsMapCols.d.results[index].ApplicationAttribute;
					console.log('Updated User Attribute');
				}
			}
			$.get(capaService + "/OperationsView", function(data) {

				operationsModel.setData({
					attMapCols : operationsMapCols,
					rows : data
				});

				console.log('cols-'+operationsModel.getJSON());
				operationsDataTable.setModel(operationsModel);
			
				operationsDataTable.bindAggregation("columns", "/attMapCols/d/results",
						function(sId, oContext) {
							var textTF = new sap.ui.commons.TextField();
							textTF.setEditable(oContext.getProperty("ColumnEditType"));
							
							return new sap.ui.table.Column(sId, {
								label : "{UserAttribute}",
								template : textTF.bindValue(oContext
										.getProperty("ApplicationAttribute")),
							

							});
						});

				operationsDataTable.bindRows("/rows/d/results");
		}, "json");
		}, "json");
		
		
		
		
		

	
	function loadAppUserData() {
		
			$.get(capaService + "/OperationsView", function(data) {

				operationsModel.setData({
					attMapCols : operationsMapCols,
					rows : data
				});
				console.log('cols-'+operationsModel.getJSON());
				operationsDataTable.setModel(operationsModel);

				operationsDataTable.bindRows("/rows/d/results");
				
			}, "json");

		
		
		

	}

	function loadAppUserDataFilter(filterValue) {
		
			$.get(capaService + "/OperationsViewWithFilterWSName(operationsNameParam='"
					+ filterValue + "')", function(data) {

				operationsModel.setData({
					attMapCols : operationsMapCols,
					rows : data
				});
				console.log('cols-'+operationsModel.getJSON());
				operationsDataTable.setModel(operationsModel);

				operationsDataTable.bindRows("/rows/d/results");
				
			}, "json");
		

	}
*/		// creating the layout for configuration.
		var oLayout2 = new sap.ui.commons.layout.MatrixLayout({
			
			layoutFixed : true,
			width : '680px',
			columns : 5,
			widths : [ '180px', '200px', '80px', '10px', '10px' ]
		});
		
		
		
	  /*  
	    oLayout2.createRow(oSearch);
	    oMLC0 = new sap.ui.commons.layout.MatrixLayoutCell();
	    oMLC0.setColSpan(3);
	    oMLC0.addContent(operationsDataTable);
	    oLayout2.createRow(oMLC0);
	    */


	return oLayout2;

	}
	
	
	
	
	
	
	
	});
