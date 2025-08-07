/**
 * This file contains all the validation related error messages
 */
attributeSetArray = [ "String_1", "String_2", "String_3", "Integer_1",
		"Integer_2", "Integer_3", "Float_1", "Float_2", "Float_3", "Boolean_1",
		"Boolean_2", "Boolean_3", "Binary_1", "Binary_2", "Binary_3" ];

var reservedWords = [ "accessible", "descending", "join", "outer", "action",
		"distinct", "key", "parameters", "add", "element", "keys", "plus",
		"alias", "else", "le", "prototype *", "also", "entity", "left",
		"raise", "and", "enum", "let", "requires", "annotation", "eq", "like",
		"return", "application", "escape", "limit", "right", "apply", "except",
		"lt", "role", "as", "exists", "max", "select", "asc", "export", "min",
		"SQLScript *", "ascending", "foreach", "minus", "sum", "association",
		"from", "namespace", "this", "avg", "ge", "ne", "to", "backlink",
		"group", "not", "top", "between", "gt", "null", "transient", "by",
		"HANAJS *", "offset", "type", "const", "having", "on", "union",
		"count", "if", "one", "view", "default", "in", "onerror", "where",
		"define", "intersect", "or", "with", "desc", "is", "order", "__count",
		"__next", "__prev", "__metadata" ];

var reasonCodes_Category = [ "HOLD", "SCRAP", "MATERIAL ISSUE",
		"MATERIAL RECEIVING", "EQUIPMENT MAINTENANCE", "DEFECT", "TEST",
		"PASS", "FAIL", "CHANGE STATUS", "GAIN REASON", "LOSS REASON",
		"RELEASE","Complete", "NA" ];
var samplingPlan_Category = [ "WHOLE", "PARTIAL" ];
var samplingStage_Category = [ "PRODUCTION","PREPRODUCTION","POSTPRODUCTION" ];
var testResult_Category = [ "APPROVED", "REJECTED" ];

var dcsType_Category = [ "Unit", "Equipment","Equipment-Production","Equipment-Cleaning-Simple","Equipment-Cleaning-Complete","Equipment-Maintenance-Off-Production","Sampling Data–Pre-Production","Sampling Data-Production"];

var pdsSet = [ "Set1", "Set2","Set3","Set4","Set5","Set6","Set7","Set8","Set9","Set10"];

var checkListType_Category = [ "Unit", "Equipment"];
var EquipmentMaintenanceLog_Category = ["Equipment Maintenance","Equipment-Cleaning-Simple","Equipment-Cleaning-Complete","Equipment-Maintenance-Off-Production"];
var PART_TYPE_CONSTANT = [ "PRODUCT", "COMPONENT", "SEMI-FINISHED" ];

var ENFORCEMENT_CONSTANT = [ "Optional", "Mandatory" ];
var EPROCEDURE_TYPE_CONSTANT = [ "CheckList", "DataCollectionSet", "Comments" ];

var MTSO = [ "Hourly", "Daily" ];

var TIMEZONE_DEFAULT = ["PST","EST",'INDIA'];

var MONTHS_CONSTANT = [ "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug",
		"Sep", "Oct", "Nov", "Dec" ];

/*var SHOPFLOOR_TREENODES = {
	"TreeNodes" : [
	{
		"Node" : "Create Work Order Lot",
		"ViewName" : "Create_WorkOrder"
	}, {
		"Node" : "Create MTS Unit",
		"ViewName" : "Unit_Creation"
	},{
		"Node" : "Create Batch Lot",
		"ViewName" : "CreateBatchLot"
	}, {
		"Node" : "Create MTS Batch Lot",
		"ViewName" : "CreateMTSBatchLot"
	}, {
		"Node" : "Std Transactions",
		"ViewName" : "Standard_Transactions"
	}, {
		"Node" : "Non Std Transactions",
		"ViewName" : "Non_Std_Transactions"
	}, {
		"Node" : "Consumption",
		"ViewName" : "Consumption"
	}, {
		"Node" : "Data Collection",
		"ViewName" : "Data_Collection"
	}, {
		"Node" : "Checklist",
		"ViewName" : "Checklist"
	}, {
		"Node" : "eDHR",
		"ViewName" : "eDHR"
	},{
		"Node" : "eBMR",
		"ViewName" : "eBMR"
	}, {
		"Node" : "Work Order History",
		"ViewName" : "WorkOrder_History"
	}, {
		"Node" : "Lot History",
		"ViewName" : "Lot_History"
	}, {
		"Node" : "Label",
		"ViewName" : "Label"
	}, {
		"Node" : "Unit History",
		"ViewName" : "Unit_History"
	}, {
		"Node" : "WIP",
		"ViewName" : "Wip"
	}, {
		"Node" : "Manufacturing Order",
		"ViewName" : "Manufacturingorder"
	}, {
		"Node" : "Equipment MaintenanceLog",
		"ViewName" : "equipmentMaintenanceLog"
	},{
		"Node" : "EquipmentLog History",
		"ViewName" : "EquipmentLogHistory"			
	},{
		"Node" : "NCR",
		"ViewName" : "NCR"
	}, {
		
		"Node" : "Material Receiving",
		"ViewName" : "materialReceiving"
	}, {
		"Node" : "Material Master Storage",
		"ViewName" : "MaterialMasterStorage"
	}, 
	{
		"Node" : "Receiving Material Sampling",
		"ViewName" : "ReceivingMaterialSampling"
	},{
		"Node" : "Finished Goods Sampling",
		"ViewName" : "FinishedGoodsSampling"
	},{
		"Node" : "Finished Weighing and Dispensing",
		"ViewName" : "FinishedWeighingandDispensing"
	},{
		"Node" : "Cockpit",
		"ViewName" : "Cockpit"
	}, {
		"Node" : "Cockpit1",
		"ViewName" : "Cockpit1"
	}, {
		"Node" : "Genealogy",
		"ViewName" : "Genealogy"
	}, {
		"Node" : "Lot Loss/Gain",
		"ViewName" : "Lot_LossGainDetails"			
	}, {
		"Node" : "Lot Splits",
		"ViewName" : "LotSplit"
	}, {
		"Node" : "Lot Merging",
		"ViewName" : "lotMerging"
	}, {
		"Node" : "Box Contents",
		"ViewName" : "Box_Contents"
	}, {
		"Node" : "Weighing and Dispensing",
		"ViewName" : "Weighing and Dispensing"
	},{
		"Node" : "Change Context",
		"ViewName" : "ChangeContext"
	}, {
		"Node" : "Finished Material Master Storage",
		"ViewName" : "FinishedMaterialMasterStorage"
	},{
		"Node" : "BMR",
		"ViewName" : "BMR"
	}]
};*/
var SHOPFLOOR_TREENODES = {
		"TreeNodes" : [
		{
			"Node" : "BMR",
			"ViewName" : "BMR"
		},
		{
			"Node" : "Process BMR",
			"ViewName" : "ProcessBMR"
		},
		/*{
			"Node" : "Process BMRNew",
			"ViewName" : "ProcessBMRNew"
		},
		{
			"Node" : "Process Data Set",
			"ViewName" : "ProcessDataSet"
		},*/
		{
			"Node" : "BMR Report",
			"ViewName" : "ProcessSetBMR"
		},
		
		{
			"Node" : "Box Contents",
			"ViewName" : "Box_Contents"
		},
		{
			"Node" : "Change Context",
			"ViewName" : "ChangeContext"
		},
	 	{
			"Node" : "Checklist",
			"ViewName" : "Checklist"
		},
		
		{
			"Node" : "Cockpit",
			"ViewName" : "Cockpit"
		}, 
		{
			"Node" : "Cockpit1",
			"ViewName" : "Cockpit1"
		},
		{
			"Node" : "Consumption",
			"ViewName" : "Consumption"
		},
		{
			"Node" : "Create Batch Lot",
			"ViewName" : "CreateBatchLot"
		}, 
		{
			"Node" : "Create MTS Batch Lot",
			"ViewName" : "CreateMTSBatchLot"
		},

	 	{
			"Node" : "Create MTS Unit",
			"ViewName" : "Unit_Creation"
		},
		{
			"Node" : "Create Work Order Lot",
			"ViewName" : "Create_WorkOrder"
		},
		{
			"Node" : "Data Collection",
			"ViewName" : "Data_Collection"
		},

		{
			"Node" : "Equipment MaintenanceLog",
			"ViewName" : "equipmentMaintenanceLog"
		},
		{
			"Node" : "EquipmentLog History",
			"ViewName" : "EquipmentLogHistory"			
		},
		{
			"Node" : "Finished Goods Sampling",
			"ViewName" : "FinishedGoodsSampling"
		},
		{
			"Node" : "Finished Material Master Storage",
			"ViewName" : "FinishedMaterialMasterStorage"
		},

		{
			"Node" : "Finished Weighing and Dispensing",
			"ViewName" : "FinishedWeighingandDispensing"
		},

		{
			"Node" : "Genealogy",
			"ViewName" : "Genealogy"
		},
	 	{
			"Node" : "Label",
			"ViewName" : "Label"
		}, 
	 	{
			"Node" : "Lot History",
			"ViewName" : "Lot_History"
		},
	 	{
			"Node" : "Lot Loss/Gain",
			"ViewName" : "Lot_LossGainDetails"			
		}, 
		{
			"Node" : "Lot Merging",
			"ViewName" : "lotMerging"
		}, 
		{
			"Node" : "Lot Splits",
			"ViewName" : "LotSplit"
		}, 
		
		{
			"Node" : "Manufacturing Order",
			"ViewName" : "Manufacturingorder"
		}, 
	 	{
			"Node" : "Material Master Storage",
			"ViewName" : "MaterialMasterStorage"
		},
	 	{
			"Node" : "Material Stock Details",
			"ViewName" : "IncomingStockDetails"
		},  
		{
			"Node" : "Material Receiving",
			"ViewName" : "materialReceiving"
		},
		{
			"Node" : "NCR",
			"ViewName" : "NCR"
		},
		{
			"Node" : "Non Std Transactions",
			"ViewName" : "Non_Std_Transactions"
		},
		{
			"Node" : "Receiving Material Sampling",
			"ViewName" : "ReceivingMaterialSampling"
		},
		{
			"Node" : "Std Transactions",
			"ViewName" : "Standard_Transactions"
		},
		
		{
			"Node" : "Unit History",
			"ViewName" : "Unit_History"
		}, 

		{
			"Node" : "WIP",
			"ViewName" : "Wip"
		},
	 	{
			"Node" : "Weighing and Dispensing",
			"ViewName" : "Weighing and Dispensing"
		},
		{
			"Node" : "Work Order History",
			"ViewName" : "WorkOrder_History"
		}, 
		 
		{
			"Node" : "eBMR",
			"ViewName" : "eBMR"
		}, 
		{
			"Node" : "eDHR",
			"ViewName" : "eDHR"
		}
	]
	};

var PHARMA_DOSAGE = {"Items":[{"name":"Pellets","value":"P"},{"name":"Granules","value":"G"},
                     {"name":"Tablets","value":"T"},{"name":"Capsules","value":"C"},{"name":"Mups","value":"M"},{"name":"Blended Pellets","value":"PB"}]};

