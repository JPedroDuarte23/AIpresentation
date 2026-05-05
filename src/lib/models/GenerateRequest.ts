export interface IGenerateRequestSettings {
  language: 'pt-BR' | 'en-US';
  industry: string;
  characterLimit?: number;
}

export interface IGenerateRequest {
  hasAcceptedPrivacy: boolean;
  candidateProfile: string;
  jobDescription: string;
  companyName: string;
  settings: IGenerateRequestSettings;
  companyDescription?: string;
  refinementFeedback?: string;
}

export class GenerateRequestDTO implements IGenerateRequest {
  public hasAcceptedPrivacy: boolean;
  public candidateProfile: string;
  public jobDescription: string;
  public companyName: string;
  public settings: IGenerateRequestSettings;
  public companyDescription?: string;
  public refinementFeedback?: string;

  constructor(data: IGenerateRequest) {
    this.hasAcceptedPrivacy = data.hasAcceptedPrivacy;
    this.candidateProfile = data.candidateProfile;
    this.jobDescription = data.jobDescription;
    this.companyName = data.companyName;
    this.settings = data.settings;
    if (data.companyDescription !== undefined) {
      this.companyDescription = data.companyDescription;
    }
    if (data.refinementFeedback !== undefined) {
      this.refinementFeedback = data.refinementFeedback;
    }
  }

  public toLangChainPayload() {
    return {
      candidateProfile: this.candidateProfile,
      jobDescription: this.jobDescription,
      companyName: this.companyName,
      companyDescription: this.companyDescription,
      settings: this.settings,
      refinementFeedback: this.refinementFeedback
    };
  }
}
