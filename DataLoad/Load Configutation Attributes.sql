

---Configuration load

insert into 

"AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" ("ConfigurationName",
"ConfigurationDescription",
"ConfigurationStatus",
"EnforceCertification",
"ESignature") values('1','ONE','TRUE','TRUE','TRUE');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Configuration" ("ConfigurationName",
"ConfigurationDescription",
"ConfigurationStatus",
"EnforceCertification",
"ESignature") values('2','TWO','FALSE','TRUE','TRUE');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('WorkCenter','Equipment','Equipment','[1..*]');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('PageDetails','','','[1..*]');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('Rule','Email','Email','[1..*]');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity",
"ValueList",
"DefaultValue")values('Operation','Buttons','Button','[1..*]','Start;Complete;Scrap;Hold;Release;Images;Workflow','Start;Complete');
--delete from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" where "AttributeName"='Buttons';

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity",
"ValueList",
"DefaultValue")values('Operation','ESignature','ESignature','[1..*]','Start;Complete;Scrap;Hold;Release','Start;Complete');


----------Label------------------------------------------

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity",
"ValueList",
"DefaultValue")values('Label','Items','Items','[1..*]','UnitNumber;OrderNumber;OrderItemNumber','');



----------Industry------------------------------------------

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity",
"ValueList",
"DefaultValue")values('Industry','All','All','[1..*]','','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity",
"ValueList",
"DefaultValue")values('Industry','General','General','[1..*]','','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity",
"ValueList",
"DefaultValue")values('Industry','History','History','[1..*]','','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity",
"ValueList",
"DefaultValue")values('Industry','Create','Create','[1..*]','','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity",
"ValueList",
"DefaultValue")values('Industry','Context','Context','[1..*]','','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity",
"ValueList",
"DefaultValue")values('Industry','Transaction','Transaction','[1..*]','','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity",
"ValueList",
"DefaultValue")values('Industry','Unit_Start_Allowed_Before_Part_Issue','Boolean','NA','FALSE;','FALSE;');





--delete from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" where "AttributeName"='AUTOMOTIVE';



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('Operation','DataCollectionSet','DataCollectionSet','[1..*]');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('Operation','CheckList','CheckList','[1..*]');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('Operation','Certification','Certification','[1..*]');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('Factory','ProductionLine','ProductionLine','[1..*]');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('ProductionLine','WorkCenter','WorkCenter','[1..*]');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity",
"ValueList",
"DefaultValue")values('Operation','Lot_Loss_Gain_Allowed','Boolean','NA','FALSE;','FALSE;');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity",
"ValueList",
"DefaultValue")values('Operation','Lot_Merge_Allowed','Boolean','NA','FALSE;','FALSE;');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity",
"ValueList",
"DefaultValue")values('Operation','Lot_Split_Allowed','Boolean','NA','FALSE;','FALSE;');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity",
"ValueList",
"DefaultValue")values('Operation','Associate_Equipment','Boolean','NA','FALSE;','FALSE;');
--select * from  "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ;

--ApplicationUser

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('ApplicationUser','Certification','Certification','[1..*]');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('ApplicationUser','Roles','Roles','[1..*]');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('ApplicationUser','Favourite','Favourite','[1..*]');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('Roles','Privileges','Privileges','[1..*]');

-- Equipment
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('Equipment','DataCollectionSet','DataCollectionSet','[1..*]');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('Equipment','CheckList','CheckList','[1..*]');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity",
"ValueList",
"DefaultValue")values('Operation','Comments','Comments','[1..*]','STANDARD_TRANSACTIONS;NON_STD_TRANSACTIONS;DATA_COLLECTION;CHECKLIST','');

--delete from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" where "EntityType"='Operation' and "AttributeName"='Comments';


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('Rule','DataCollectionSet','DataCollectionSet','[1..*]');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('Part','Bom','Bom','[1..*]');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('Specification','EProcedure','EProcedure','[1..*]')

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ConfigurationAttributes" ("EntityType",
"AttributeName",
"AttributeType",
"Multiplicity")values('ApplicationUser','Project','Project','[1..*]');














---For Simulation and ERP
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.SimulationAttributes" values('CreateBom','CreateBom','CreateBom','1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.SimulationAttributes" values('WorkOrder','DeleteWorkOrder','DeleteWorkOrder','1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.SimulationAttributes" values('CreateDCS','CreateDCS','CreateDCS','1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.SimulationAttributes" values('CompleteUnit','OneUnitwithPass','OneUnitwithPass','1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.SimulationAttributes" values('CompleteUnit','MultipleUnitwithPass','MultipleUnitwithPass','1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.SimulationAttributes" values('CompleteUnit','MultipleUnitwithFail','MultipleUnitwithFail','1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.SimulationAttributes" values('Simulate','StartThread','StartThread','1');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.SapAttributes" values('Incoming','Bom','ERPIncoming','1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.SapAttributes" values('Incoming','Parts','ERPIncoming','1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.SapAttributes" values('Incoming','Workflow','ERPIncoming','1');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.SapAttributes" values('Outgoing','DefectLog','ERPOutgoing','1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.SapAttributes" values('Outgoing','UnitLog','ERPOutgoing','1');
